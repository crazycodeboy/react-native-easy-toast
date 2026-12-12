# react-native-easy-toast

Show a short message in React Native with one ref. Use text or JSX on iOS and Android. No native linking or global provider.

[中文](./README.zh.md) · [npm](https://www.npmjs.com/package/react-native-easy-toast) · [Quick start](#getting-started) · [Toast behind a Modal](#toast-behind-a-modal) · [Two positions](#two-positions) · [API](#api)

**Does the toast only appear after you close a React Native Modal?** Move `<Toast />` inside the modal. [Copy the fix](#toast-behind-a-modal) or [try both placements in Expo Go](./examples).

## Installation

In an existing React Native or Expo app, run this once.

```sh
npm install react-native-easy-toast
```

The examples below use [react-native-easy-toast 2.3.0 from npm](https://www.npmjs.com/package/react-native-easy-toast/v/2.3.0). They run independently. Copy one into `App.tsx` in a test app, or use it as a screen in your router.

## Getting started

Tap **Show toast** to see “Saved” at the top of the screen. Place `<Toast />` last in a full-screen container so it can draw above its siblings.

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

## Toast behind a Modal

On Android a React Native [Modal](https://reactnative.dev/docs/modal) has its own window. A higher `zIndex` on the page cannot put the error inside that window. For a form error, give the editor its own toast. Keep a separate page ref if you also need messages outside the editor.

| Page ref · error hidden | Modal ref · error visible |
|:---:|:---:|
| <img src="./examples/Screenshots/modal-behind.png" width="206" alt="The editor covers the error"> | <img src="./examples/Screenshots/modal-visible.png" width="206" alt="Check your email appears above the editor"> |

**Try it.** Tap **Open editor → Simulate error → Close editor**, then reopen. “Check your email” should appear in the editor and disappear with it.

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

To reproduce the left screenshot, move just the `<Toast />` line above `<Modal>`. Close the editor within four seconds and the error appears on the page instead. For a confirmation intended for the page, show it there once the editor has closed. React Native's [`onDismiss`](https://reactnative.dev/docs/modal#ondismiss) is iOS-only.

We captured both layouts about 0.9 seconds after the same tap on an Android 15 emulator (Expo Go 58.0.7, React Native 0.88 project). This example covers a plain RN Modal. Native navigation sheets and iOS presentation need separate checks. Thanks to the reporters of [#75](https://github.com/crazycodeboy/react-native-easy-toast/issues/75) and [#12](https://github.com/crazycodeboy/react-native-easy-toast/issues/12).

## Two positions

`position` belongs to the component. For a [top and center message on the same screen](./examples/Screenshots/two-positions.png), use two refs, as suggested in [#84](https://github.com/crazycodeboy/react-native-easy-toast/issues/84#issuecomment-537826894). Tap **Show top**, then **Show center** within three seconds.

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

## Troubleshooting

| Symptom | First check |
|---|---|
| [Nothing appears on Android](https://github.com/crazycodeboy/react-native-easy-toast/issues/69) | Run the top-position example in a full-screen view outside a scroll container. Check that the ref has mounted before calling `show`. If it works there, check parent clipping, rotation and offsets. |
| Toast appears under tabs | Put the page host after the navigator in a full-screen parent. Check whether the target is a [separate modal](#toast-behind-a-modal). |
| A later message closes too early | [#54](https://github.com/crazycodeboy/react-native-easy-toast/issues/54) describes overlapping messages. In 2.3.0, an earlier timer can still close a replacement. Avoid relying on an interrupted message's callback to trigger a business action. |

## API

With a mounted ref, call `toast.current?.show(text, duration, onClose, onPress)`. Time values are milliseconds. `text` accepts a string or a React element. `duration` defaults to 500. The optional `onClose` runs after fade-out. For a persistent toast, import `{ DURATION }` from the package and call `toast.current?.show('Syncing', DURATION.FOREVER)`.

- `toast.current?.close(100)` starts fading out after 100 ms. Pass only the optional delay to `close`.
- `close()` reuses the current duration. For a persistent toast, `close()` and `close(0)` use the default 250 ms delay.
- To show custom content, pass a React element as the first argument, for example `toast.current?.show(<SyncStatus />, 2000)` with your own `SyncStatus` component.

| Prop | Default | What it controls |
|---|---|---|
| `position` | `'bottom'` | `'top'`, `'center'` or `'bottom'` |
| `positionValue` | `120` | Offset from the top or bottom. Adjust for the screen's safe area. |
| `style` / `textStyle` | Black panel, white text | Container and text styles |
| `opacity` | `1` | Visible opacity |
| `fadeInDuration` / `fadeOutDuration` | `500` each | Animation durations in ms |
| `useNativeAnimation` | `false` | Uses the native driver for the opacity animation. See [#101](https://github.com/crazycodeboy/react-native-easy-toast/issues/101). |
| `defaultCloseDelay` | `250` | Fallback delay in ms for a zero-duration close |

**TypeScript in 2.3.0.** The runtime accepts `style`, `useNativeAnimation`, `defaultCloseDelay` and a fourth `onPress` argument, but the published declarations omit them. The published implementation sets pointer events to `auto` internally. All three examples above compile with the published types.

## Demo

[Run the Expo example](./examples) · [App.tsx](./examples/App.tsx) · [Original demo GIF](./examples/Screenshots/react-native-easy-toast-screenshots.gif) · [GitHubPopular](https://github.com/crazycodeboy/GitHubPopular)

## Contribution

If the example behaves differently, [share a minimal reproduction](https://github.com/crazycodeboy/react-native-easy-toast/issues/new). Include the package version, RN or Expo version, platform, container and exact taps. Omit private data. Pull requests with a regression case are welcome.

[Star Easy Toast](https://github.com/crazycodeboy/react-native-easy-toast) to keep the examples handy. [Follow @crazycodeboy](https://github.com/crazycodeboy) for more React Native debugging examples with device checks.

[MIT](./LICENSE)
