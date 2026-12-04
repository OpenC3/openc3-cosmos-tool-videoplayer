/*
# Copyright 2022 Ball Aerospace & Technologies Corp.
# All Rights Reserved.
#
# This program is free software; you can modify and/or redistribute it
# under the terms of the GNU Affero General Public License
# as published by the Free Software Foundation; version 3 with
# attribution addendums as found in the LICENSE.txt
#
# This program is distributed in the hope that it will be useful,
# but WITHOUT ANY WARRANTY; without even the implied warranty of
# MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
# GNU Affero General Public License for more details.
#
# This program may also be used under the terms of a commercial or
# enterprise edition license of COSMOS if purchased from the
# copyright holder

# Modified by OpenC3, Inc.
# All changes Copyright 2025, OpenC3, Inc.
# All Rights Reserved
#
# This file may also be used under the terms of a commercial license
# if purchased from OpenC3, Inc.
*/

import Hls from 'hls.js'
import { OpenC3Api } from '@openc3/js-common/services'
import { createPlaylistBlobUrl } from '.'

export default class extends Hls.DefaultConfig.loader {
  constructor(hlsConfig) {
    super(hlsConfig)
    this.blobUrl = null // Used to revoke object URLs created by the loader
    this.api = new OpenC3Api()
    const load = this.load.bind(this)
    this.load = function (context, config, callbacks) {
      // hls.js passes its own config object, so this is the configuration name
      // the owning VideoPlayer set (see openConfiguration). Don't use the
      // lastconfig localStorage entry: it belongs to the tool, not to widgets.
      const configName = hlsConfig.openc3ConfigName
      // For direct external HLS streams let hls.js fetch the variant playlists itself.
      const isExternalUrl =
        typeof context.url === 'string' && /^https?:\/\//i.test(context.url)
      if (context.type == 'manifest' || !configName || isExternalUrl) {
        load(context, config, callbacks)
        return
      }
      // Get the playlist data from redis
      this.api.load_config('video-player', configName).then((toolConfig) => {
        // Revoke the old URL because it's no longer needed
        URL.revokeObjectURL(this.blobUrl)
        // Create a blob for the playlist and load that instead
        context.url = this.blobUrl = createPlaylistBlobUrl(
          JSON.parse(toolConfig).indexes[
            context.url.substring(context.url.lastIndexOf('/') + 1)
          ],
        )
        load(context, config, callbacks)
      })
    }
  }
}
