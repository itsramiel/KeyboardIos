import { useState } from 'react';
import { TextInput, View } from 'react-native';
import {
  KeyboardAvoidingView,
  KeyboardProvider,
} from 'react-native-keyboard-controller';

function App() {
  const [isFocused, setIsFocused] = useState(false);

  const onFocus = () => {
    setTimeout(() => {
      setIsFocused(true);
    }, 0);
  };

  const onBlur = () => {
    setTimeout(() => {
      setIsFocused(false);
    }, 0);
  };

  return (
    <KeyboardProvider>
      <KeyboardAvoidingView
        behavior="translate-with-padding"
        style={{ flex: 1 }}
      >
        <View style={{ flex: 1, backgroundColor: 'red' }} />
        <View style={{ flexDirection: 'row' }}>
          <TextInput
            style={{
              padding: 12,
              borderWidth: 1,
              borderColor: 'black',
              flex: 1,
            }}
            onFocus={onFocus}
            onBlur={onBlur}
          />
          {isFocused ? (
            <View style={{ width: 50, height: 50, backgroundColor: 'green' }} />
          ) : null}
        </View>
      </KeyboardAvoidingView>
    </KeyboardProvider>
  );
}

export default App;
