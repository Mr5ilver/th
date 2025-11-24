#include <napi.h>

Napi::Object Initialize(Napi::Env env, Napi::Object exports) {
    return exports;
}

NODE_API_MODULE(input_capture, Initialize)
