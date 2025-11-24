{
  "targets": [
    {
      "target_name": "input_capture",
      "sources": [ "input_capture.cpp" ],
      "conditions": [
        ['OS=="win"', {
          "libraries": [ "-luser32", "-ldwmapi" ]
        }]
      ],
      "include_dirs": [
        "<!(node -e \"require('node-addon-api').include_dir\")"
      ],
      "dependencies": [
        "<!(node -e \"require('node-addon-api').gyp\")"
      ],
      'defines': [ 'NAPI_DISABLE_CPP_EXCEPTIONS' ]
    }
  ]
}
