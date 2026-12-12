import React, { useRef, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Toast from 'react-native-easy-toast';

type Host = 'modal' | 'page';

export default function App() {
  const [host, setHost] = useState<Host | null>(null);
  const page = useRef<Toast>(null);
  const editor = useRef<Toast>(null);
  const center = useRef<Toast>(null);

  function showError() {
    const target = host === 'modal' ? editor : page;
    target.current?.show('Check your email', 4000);
  }

  function showBoth() {
    page.current?.show('Saved', 3000);
    center.current?.show('Ready to share', 3000);
  }

  const close = () => setHost(null);

  return (
    <View style={s.screen}>
      <ScrollView contentContainerStyle={[s.content, s.home]}>
        <View>
          <Text style={s.title} accessibilityRole="header">Where’s my toast?</Text>
          <Text style={s.body}>Open the same editor with the toast mounted in two different places.</Text>
          <Action label="Inside the modal" onPress={() => setHost('modal')} />
          <Action label="On the page" onPress={() => setHost('page')} secondary />
        </View>
        <View style={s.positions}>
          <Text style={s.subtitle} accessibilityRole="header">Two positions</Text>
          <Text style={s.body}>Use separate refs to show a message at the top and another in the center.</Text>
          <Action label="Show both" onPress={showBoth} secondary />
        </View>
      </ScrollView>
      <Toast ref={page} position="top" positionValue={64} />
      <Toast ref={center} position="center" />

      <Modal visible={host !== null} animationType="none" onRequestClose={close}>
        <View style={s.screen}>
          <ScrollView contentContainerStyle={s.content}>
            <Text style={s.label}>{host === 'modal' ? 'TOAST INSIDE MODAL' : 'TOAST ON PAGE'}</Text>
            <Text style={s.title} accessibilityRole="header">Edit email</Text>
            <Text style={s.body}>Simulate a form error, then close the editor within four seconds.</Text>
            <Action label="Simulate error" onPress={showError} />
            <Action label="Close editor" onPress={close} secondary />
          </ScrollView>
          <Toast ref={editor} position="top" positionValue={64} />
        </View>
      </Modal>
    </View>
  );
}

type ActionProps = { label: string; onPress: () => void; secondary?: boolean };

function Action({ label, onPress, secondary }: ActionProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [s.button, secondary && s.secondary, pressed && s.pressed]}>
      <Text style={[s.buttonText, secondary && s.dark]}>{label}</Text>
    </Pressable>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F5F8F7' },
  content: {
    flexGrow: 1, justifyContent: 'center', alignSelf: 'center', width: '100%', maxWidth: 480,
    paddingHorizontal: 26, paddingTop: 112, paddingBottom: 56,
  },
  label: { color: '#09685A', fontSize: 12, fontWeight: '700', letterSpacing: 1.6, marginBottom: 12 },
  home: { justifyContent: 'space-between', gap: 68 },
  title: { fontSize: 32, lineHeight: 37, fontWeight: '700', letterSpacing: -1, color: '#102923' },
  subtitle: { fontSize: 23, fontWeight: '700', color: '#102923' },
  body: { color: '#425954', fontSize: 16, lineHeight: 23, marginTop: 10, marginBottom: 12 },
  button: {
    backgroundColor: '#09685A', borderRadius: 13, alignItems: 'center', justifyContent: 'center',
    minHeight: 52, padding: 12, marginTop: 12,
  },
  buttonText: { color: 'white', fontSize: 16, fontWeight: '600' },
  secondary: { backgroundColor: '#DEEBE6' },
  dark: { color: '#12483C' },
  pressed: { opacity: 0.75 },
  positions: { borderTopWidth: 1, borderColor: '#CCDBD6', paddingTop: 20 },
});
