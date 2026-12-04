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
# All changes Copyright 2025, OpenC3, Inc.
# All Rights Reserved
#
# This file may also be used under the terms of a commercial license 
# if purchased from OpenC3, Inc.
-->

<template>
  <v-app id="innerapp">
    <router-view></router-view>
  </v-app>
</template>

<style>
/* The tool bundles its own copy of @openc3/vue-common, so TopBar's scoped
   .app-title style uses a different data-v id than the vue-common styles the
   host page loads, and never matches. This lives in App.vue (tool only), not
   VideoPlayer.vue, so the VIDEOPLAYER widget doesn't inject it into other
   tools' pages. */
#openc3-menu .app-title {
  font-size: 2rem;
}
</style>
