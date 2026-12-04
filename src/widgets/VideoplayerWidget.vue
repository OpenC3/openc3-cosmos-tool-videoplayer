<!--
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
# All changes Copyright 2026, OpenC3, Inc.
# All Rights Reserved
#
# This file may also be used under the terms of a commercial license
# if purchased from OpenC3, Inc.
-->

<template>
  <video-player widget :widget-config="parameters[0]" />
</template>

<script>
import { Widget } from '@openc3/vue-common/widgets'
import VideoPlayer from '../tools/VideoPlayer/VideoPlayer.vue'

export default {
  components: {
    VideoPlayer,
  },
  mixins: [Widget],
  created() {
    this.verifyNumParams(
      'VIDEOPLAYER',
      1,
      1,
      'VIDEOPLAYER <Configuration Name>',
    )
  },
}
</script>
