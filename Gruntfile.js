module.exports = function(grunt) {

  grunt.initConfig({
    pkg: grunt.file.readJSON('package.json'),

    connect: {
      server: {
        options: {
          port: 8000,
          base: '.'
        }
      }
    },

    jshint: {
      files: ['src/jail.js'],
      options: {
        globals: {
          jQuery: true,
          define: true
        }
      }
    },

    uglify: {
      options: {
        banner: '/*! <%= pkg.name %> - v<%= pkg.version %> - ' +
          '<%= grunt.template.today("yyyy-mm-dd") %>\n' +
          '<%= pkg.homepage ? "* " + pkg.homepage + "\\n" : "" %>' +
          '* Copyright (c) <%= grunt.template.today("yyyy") %> <%= pkg.author.name %>;' +
          ' Licensed <%= pkg.licenses.map(function (l) { return l.type; }).join(", ") %> */\n'
      },
      dist: {
        files: {
          'dist/jail.min.js': ['src/jail.js']
        }
      }
    },

    jasmine: {
      pivotal: {
        src: 'src/jail.js',
        options: {
          specs: 'spec/jailSpec.js',
          // Use the jasmine-core pinned in package.json (Jasmine 7 can't run this plugin).
          // This path is relative to grunt-contrib-jasmine/.jasmine. A plain version number
          // would download it through pacote, which breaks with our patched tar override.
          version: '../../jasmine-core',
          helpers: [
            'spec/helpers/jasmine-jquery.js',
            'spec/helpers/specHelper.js'
          ],
          vendor: [
            'lib/jquery.js',
            'lib/require.js'
          ],
          host: 'http://127.0.0.1:8000',
          // Ubuntu 23.10+ CI runners block Chrome's sandbox, so disable it there only.
          sandboxArgs: {
            args: process.env.CI ? ['--no-sandbox', '--disable-setuid-sandbox'] : []
          }
        }
      }
    },

    watch: {
      files: ['<%= jshint.files %>'],
      tasks: ['jshint', 'jasmine']
    }
  });

  grunt.loadNpmTasks('grunt-contrib-connect');
  grunt.loadNpmTasks('grunt-contrib-jshint');
  grunt.loadNpmTasks('grunt-contrib-uglify');
  grunt.loadNpmTasks('grunt-contrib-jasmine');
  grunt.loadNpmTasks('grunt-contrib-watch');

  grunt.registerTask('default', ['jshint', 'connect', 'jasmine', 'uglify']);
  grunt.registerTask('travis', ['jshint', 'connect', 'jasmine']);
  grunt.registerTask('test', ['connect', 'jasmine']);
};
