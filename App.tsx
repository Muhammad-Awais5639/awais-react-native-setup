
import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  StatusBar,
} from 'react-native';

// Reusable Input Component
const InputField = ({label, placeholder, value, onChangeText, secureTextEntry = false}: any) => {
  return (
    <View style={styles.inputContainer}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#999"
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
      />
    </View>
  );
};

// Reusable Button Component
const PrimaryButton = ({title, onPress}: any) => {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
};

function App() {
  const [screen, setScreen] = useState('signup');

  const [users, setUsers] = useState<any[]>([]);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setDob] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Sign Up Function
  const handleRegister = () => {
    if (!fullName || !email || !dob || !phone || !password) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    const existingUser = users.find(
      user => user.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (existingUser) {
      Alert.alert('Error', 'Email already registered');
      return;
    }

    const newUser = {
      fullName,
      email: email.trim(),
      dob,
      phone,
      password,
    };

    setUsers([...users, newUser]);

    Alert.alert('Success', 'Registration successful');

    setLoginEmail(email.trim());
    setFullName('');
    setEmail('');
    setDob('');
    setPhone('');
    setPassword('');

    setScreen('login');
  };

  // Login Function
  const handleLogin = () => {
    const foundUser = users.find(
      user =>
        user.email.toLowerCase() === loginEmail.trim().toLowerCase() &&
        user.password === loginPassword
    );

    if (foundUser) {
      Alert.alert('Success', 'User login successfully');
      setLoginPassword('');
    } else {
      Alert.alert('Error', 'User not found');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#FFFFFF" barStyle="dark-content" />

      {screen === 'signup' ? (
        <ScrollView contentContainerStyle={styles.content}>
          <TouchableOpacity onPress={() => Alert.alert('Welcome')}>
            <Text style={styles.back}>‹</Text>
          </TouchableOpacity>

          <Text style={styles.heading}>Sign up</Text>
          <Text style={styles.subtitle}>
            Create an account to continue
          </Text>

          <InputField
            label="Full Name"
            placeholder="Enter your full name"
            value={fullName}
            onChangeText={setFullName}
          />

          <InputField
            label="Email"
            placeholder="Enter your email"
            value={email}
            onChangeText={setEmail}
          />

          <InputField
            label="Date of Birth"
            placeholder="DD/MM/YYYY"
            value={dob}
            onChangeText={setDob}
          />

          <InputField
            label="Phone Number"
            placeholder="Enter your phone number"
            value={phone}
            onChangeText={setPhone}
          />

          <InputField
            label="Set Password"
            placeholder="Enter your password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <PrimaryButton
            title="Register"
            onPress={handleRegister}
          />

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Already have an account?{' '}
            </Text>
            <TouchableOpacity onPress={() => setScreen('login')}>
              <Text style={styles.link}>Login</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.logo}>🔷 Logoipsum</Text>

          <Text style={styles.heading}>Sign in to your Account</Text>
          <Text style={styles.subtitle}>
            Enter your email and password to login
          </Text>

          <InputField
            label="Email"
            placeholder="Enter your email"
            value={loginEmail}
            onChangeText={setLoginEmail}
          />

          <InputField
            label="Password"
            placeholder="Enter your password"
            value={loginPassword}
            onChangeText={setLoginPassword}
            secureTextEntry
          />

          <TouchableOpacity
            style={styles.forgot}
            onPress={() =>
              Alert.alert('Forgot Password', 'Please contact your administrator.')
            }>
            <Text style={styles.link}>Forgot Password?</Text>
          </TouchableOpacity>

          <PrimaryButton
            title="Log in"
            onPress={handleLogin}
          />

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Don't have an account?{' '}
            </Text>
            <TouchableOpacity onPress={() => setScreen('signup')}>
              <Text style={styles.link}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 28,
    paddingTop: 35,
    paddingBottom: 30,
  },
  back: {
    fontSize: 32,
    color: '#222',
    marginBottom: 15,
  },
  logo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2563EB',
    marginBottom: 45,
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#171717',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    color: '#888888',
    marginBottom: 35,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: '#333333',
    marginBottom: 9,
    fontWeight: '500',
  },
  input: {
    height: 52,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 9,
    paddingHorizontal: 15,
    fontSize: 15,
    color: '#222222',
    backgroundColor: '#FFFFFF',
  },
  button: {
    height: 53,
    backgroundColor: '#2864E8',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
    elevation: 3,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30,
  },
  footerText: {
    fontSize: 13,
    color: '#777777',
  },
  link: {
    color: '#2864E8',
    fontSize: 13,
    fontWeight: '600',
  },
  forgot: {
    alignItems: 'flex-end',
    marginBottom: 10,
  },
});

export default App;
