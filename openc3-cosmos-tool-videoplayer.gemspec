# encoding: ascii-8bit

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

require 'json'

# Create the overall gemspec
spec = Gem::Specification.new do |s|
  s.name = 'openc3-cosmos-tool-videoplayer'
  s.summary = 'Video Player Tool'
  s.description = <<-EOF
    This plugin provides COSMOS 6 with an integrated video player capable of playing back most common video file types, as well as HLS streams. Included is the top-level tool and a widget that can be used in TlmViewer screens.
  EOF
  s.authors = ['OpenC3, Inc.', 'Gerhard van Andel']
  s.email = ['plugins@openc3.com']
  s.homepage = 'https://github.com/OpenC3/openc3-cosmos-tool-videoplayer'

  s.platform = Gem::Platform::RUBY
  s.required_ruby_version = '>= 3.0.0'

  if ENV['VERSION']
    s.version = ENV['VERSION'].dup
  else
    package = JSON.parse(File.read(File.join(__dir__, 'package.json')))
    s.version = package['version']
  end
  s.licenses = ['MIT']

  s.files = Dir.glob("{targets,lib,procedures,public,tools,microservices}/**/*") + %w(Rakefile LICENSE.txt README.md plugin.txt)

  s.metadata = {
    "openc3_store_keywords" => "tool, video, streaming",
    "source_code_uri" => "https://github.com/OpenC3/openc3-cosmos-tool-videoplayer",
    "openc3_cosmos_minimum_version" => "6.0.0"
  }
end
