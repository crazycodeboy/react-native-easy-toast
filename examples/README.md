# React Native toast inside a Modal

[中文](#中文) · [App.tsx](./App.tsx) · [Copy the minimal fix](../README.md#toast-behind-a-modal)

See what happens when the same error goes to the page or to the editor. This Expo project installs [react-native-easy-toast 2.3.0](https://www.npmjs.com/package/react-native-easy-toast/v/2.3.0) from npm. You can try both placements without editing your app.

## Run

Use Node.js 24 with npm and an Expo Go client compatible with SDK 58. From a fresh terminal, run these commands and open the project in Expo Go. If you already have the repository, start in `examples/` with `npm ci`.

```sh
git clone --depth 1 https://github.com/crazycodeboy/react-native-easy-toast.git
cd react-native-easy-toast/examples
npm ci --ignore-scripts
npm start
```

| Tap | Expected result |
|---|---|
| **Inside the modal → Simulate error** | “Check your email” appears in the editor. Close and reopen it to confirm the error is gone. |
| **On the page → Simulate error → Close editor** | Close within four seconds. The modal hides the toast until you close the editor. |
| **Show both** | Two refs display “Saved” at the top and “Ready to share” in the center. |

| Error inside the editor | Two independent messages |
|:---:|:---:|
| <img src="./Screenshots/expo-modal.png" width="206" alt="Check your email above the modal editor"> | <img src="./Screenshots/expo-positions.png" width="206" alt="Saved at the top and Ready to share in the center"> |

Tested on an Android 15 emulator with Expo Go 58.0.7. Run `npm run check` for TypeScript and `npm run bundle` to export Android and iOS JavaScript. iOS presentation and physical devices still need testing. This example uses React Native's built-in Modal. Navigation sheets can behave differently.

## 中文

用同一个错误提示对比两种挂载位置。示例从 npm 安装正式版 2.3.0，无需改动现有项目。准备 Node.js 24 和兼容 SDK 58 的 Expo Go，运行[上面的四条命令](#run)。如果已经克隆仓库，在 `examples/` 目录执行最后两条即可。

1. 点 **Inside the modal → Simulate error**，弹窗内立即显示提示。关闭再打开，错误已消失。
2. 点 **On the page → Simulate error**，提示被弹窗遮住。在 4 秒内点 **Close editor**，就能看到主页上的提示。
3. 等提示消失后点 **Show both**，顶部和中间同时显示两条消息。

需要移植到已有项目时，可以直接复制[单个 ref 的示例](../README.zh.md#弹窗遮挡)。截图来自 Android 15 模拟器。iOS 已验证 JS 导出，原生显示、实体设备和导航框架的弹层仍需单独验证。

## Previous example

The [original native project](https://github.com/crazycodeboy/react-native-easy-toast/tree/c6ca583d97ccdf8dcb94bf3d11c92f580cea0d7f/examples) used Easy Toast 1.2.0. The new example runs in Expo Go and requires no changes to existing apps. Thanks to the developers who reported [#12](https://github.com/crazycodeboy/react-native-easy-toast/issues/12), [#24](https://github.com/crazycodeboy/react-native-easy-toast/issues/24) and [#84](https://github.com/crazycodeboy/react-native-easy-toast/issues/84).

[Easy Toast](https://github.com/crazycodeboy/react-native-easy-toast) · [More React Native examples by @crazycodeboy](https://github.com/crazycodeboy) · [MIT](../LICENSE)
