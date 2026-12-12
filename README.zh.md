# react-native-easy-toast

一个 ref 就能在 React Native 里显示文字或 JSX 提示。支持 iOS 与 Android，无需原生链接或全局 Provider。

[English](./README.md) · [npm](https://www.npmjs.com/package/react-native-easy-toast) · [快速上手](#快速上手) · [弹窗遮挡](#弹窗遮挡) · [两个位置](#两个位置) · [API](#api)

**React Native Modal 里看不到 Toast，关窗后才出现？** 把 `<Toast />` 移进弹窗。[复制修复代码](#弹窗遮挡)，或在 [Expo Go 里直接对比两种放法](./examples#中文)。

## 安装

在已有的 React Native 或 Expo 项目里执行一次。

```sh
npm install react-native-easy-toast
```

下列三个示例都使用 [npm 正式版 2.3.0](https://www.npmjs.com/package/react-native-easy-toast/v/2.3.0)，可以分别运行。任选一段复制到测试项目的 `App.tsx`。使用路由框架时，也可以把它放在单独的页面里。

## 快速上手

点击 **Show toast**，屏幕顶部会出现“Saved”。把 `<Toast />` 放在全屏容器的末尾，便于它显示在同级元素上方。

```tsx
import React, { useRef } from 'react';
import { Button, View } from 'react-native';
import Toast from 'react-native-easy-toast';

export default function App() {
  const toast = useRef<Toast>(null);

  return (
    <View style={{ flex: 1, justifyContent: 'center' }}>
      <Button title="Show toast" onPress={() => toast.current?.show('Saved', 2000)} />
      <Toast ref={toast} position="top" positionValue={64} />
    </View>
  );
}
```

## 弹窗遮挡

Android 上的 React Native [Modal](https://reactnative.dev/docs/modal) 有独立的原生窗口。调高主页的 `zIndex`，无法把错误提示移进这个窗口。表单校验失败时，用弹窗内的 Toast 显示错误。如果主页也要发提示，给它保留单独的 ref。

| Toast 放在主页，错误被挡住 | Toast 放进弹窗，当场看见错误 |
|:---:|:---:|
| <img src="./examples/Screenshots/modal-behind.png" width="206" alt="错误提示被编辑器遮住"> | <img src="./examples/Screenshots/modal-visible.png" width="206" alt="编辑器上方显示 Check your email"> |

依次点 **Open editor → Simulate error → Close editor**，再重新打开。错误提示“Check your email”应该只在编辑器里出现，关窗后消失。

```tsx
import React, { useRef, useState } from 'react';
import { Button, Modal, View } from 'react-native';
import Toast from 'react-native-easy-toast';

export default function App() {
  const [open, setOpen] = useState(false);
  const toast = useRef<Toast>(null);
  const close = () => setOpen(false);

  return (
    <View style={{ flex: 1, justifyContent: 'center' }}>
      <Button title="Open editor" onPress={() => setOpen(true)} />
      <Modal visible={open} animationType="none" onRequestClose={close}>
        <View style={{ flex: 1, justifyContent: 'center', backgroundColor: 'white' }}>
          <Button title="Simulate error" onPress={() => toast.current?.show('Check your email', 4000)} />
          <Button title="Close editor" onPress={close} />
          <Toast ref={toast} position="top" positionValue={64} />
        </View>
      </Modal>
    </View>
  );
}
```

要复现左图，只需把 `<Toast />` 那一行移到 `<Modal>` 上方。触发报错后 4 秒内关闭编辑器，就能在主页看到刚才被遮住的错误。如果希望关窗后才告诉用户保存成功，等编辑器关闭后再用主页的 ref 提示一次。React Native 的 [`onDismiss`](https://reactnative.dev/docs/modal#ondismiss) 仅适用于 iOS。

两张截图均来自 Android 15 模拟器，拍摄于点击同一按钮约 0.9 秒后。项目使用 React Native 0.88，客户端为 Expo Go 58.0.7。这里验证的是普通 RN Modal，原生导航弹层和 iOS 显示效果还需单独验证。感谢 [#75](https://github.com/crazycodeboy/react-native-easy-toast/issues/75) 与 [#12](https://github.com/crazycodeboy/react-native-easy-toast/issues/12) 的反馈者。

## 两个位置

`position` 属于组件。要在[同一页的顶部和中间分别显示](./examples/Screenshots/two-positions.png)，可以采用 [#84 的建议](https://github.com/crazycodeboy/react-native-easy-toast/issues/84#issuecomment-537826894)，各放一个 ref。点 **Show top**，再在 3 秒内点 **Show center**。

```tsx
import React, { useRef } from 'react';
import { Button, View } from 'react-native';
import Toast from 'react-native-easy-toast';

export default function App() {
  const top = useRef<Toast>(null);
  const center = useRef<Toast>(null);

  return (
    <View style={{ flex: 1, justifyContent: 'flex-end', paddingBottom: 80 }}>
      <Button title="Show top" onPress={() => top.current?.show('Saved', 3000)} />
      <Button title="Show center" onPress={() => center.current?.show('Retry', 3000)} />
      <Toast ref={top} position="top" positionValue={64} />
      <Toast ref={center} position="center" />
    </View>
  );
}
```

## 常见问题

| 现象 | 建议先检查 |
|---|---|
| [Android 上没有提示](https://github.com/crazycodeboy/react-native-easy-toast/issues/69) | 在滚动区域外的全屏容器里跑顶部示例。确认调用 `show` 时 ref 已挂载。如果能显示，再检查父容器裁剪、屏幕旋转和位置偏移。 |
| 提示被标签栏挡住 | 把主页 Toast 放在全屏容器里、导航组件之后。确认目标页面是否处于[独立弹窗](#弹窗遮挡)中。 |
| 第二条提示提前消失 | [#54](https://github.com/crazycodeboy/react-native-easy-toast/issues/54) 记录了连续调用的问题。2.3.0 中旧计时器仍可能提前关闭新提示。业务操作应避免依赖被打断的提示回调。 |

## API

组件挂载后调用 `toast.current?.show(text, duration, onClose, onPress)`。时间单位均为毫秒。`text` 可以是字符串或 React 元素，`duration` 默认为 500。可选的 `onClose` 在淡出后触发。需要常驻提示时，从包中导入 `{ DURATION }`，然后调用 `toast.current?.show('Syncing', DURATION.FOREVER)`。

- `toast.current?.close(100)` 会在 100 毫秒后开始淡出。`close` 只接收一个可选的延迟参数。
- `close()` 沿用当前消息的时长。对常驻消息调用 `close()` 或 `close(0)` 时，默认延迟 250 毫秒。
- 第一个参数也可以是自定义 React 元素。已有 `SyncStatus` 组件时，可以调用 `toast.current?.show(<SyncStatus />, 2000)`。

| 属性 | 默认值 | 用途 |
|---|---|---|
| `position` | `'bottom'` | 可选 `'top'`、`'center'` 或 `'bottom'` |
| `positionValue` | `120` | 距顶部或底部的偏移，按实际安全区调整 |
| `style` / `textStyle` | 黑底白字 | 面板与文字样式 |
| `opacity` | `1` | 显示时的不透明度 |
| `fadeInDuration` / `fadeOutDuration` | 各 `500` | 淡入、淡出动画时长，单位为毫秒 |
| `useNativeAnimation` | `false` | 使用原生驱动执行透明度动画。参见 [#101](https://github.com/crazycodeboy/react-native-easy-toast/issues/101)。 |
| `defaultCloseDelay` | `250` | 关闭时延迟参数为零所采用的等待时长，单位为毫秒 |

**2.3.0 的 TypeScript 支持范围**。运行时支持 `style`、`useNativeAnimation`、`defaultCloseDelay` 和第四个参数 `onPress`，正式版类型声明尚未包含它们。正式版内部把 `pointerEvents` 设为 `auto`。上面三段示例均通过正式版类型检查。

## Demo

[运行 Expo 示例](./examples#中文) · [App.tsx](./examples/App.tsx) · [原版演示图](./examples/Screenshots/react-native-easy-toast-screenshots.gif) · [GitHubPopular](https://github.com/crazycodeboy/GitHubPopular)

## 贡献

如果结果不同，欢迎[提交最小复现](https://github.com/crazycodeboy/react-native-easy-toast/issues/new)。附上包版本、RN 或 Expo 版本、平台、容器和点击顺序，去掉私人数据。也欢迎附带回归用例的 PR。

可以[收藏 Easy Toast](https://github.com/crazycodeboy/react-native-easy-toast)方便下次排查，或[关注 @crazycodeboy](https://github.com/crazycodeboy)查看后续带有设备验证的 React Native 排障实例。

[MIT](./LICENSE)
