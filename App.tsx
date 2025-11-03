import React, { useState, useEffect } from 'react';
import { GoogleSignin, GoogleSigninButton, statusCodes } from '@react-native-google-signin/google-signin';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
  Alert,
  Image,
  FlatList,
  ActivityIndicator,
} from 'react-native';

interface Product {
  id: number;
  title: string;
  thumbnail: string;
  price: number;
}

const ProductItem = ({ item }: { item: Product }) => (
  <View style={styles.productItem}>
    <Image source={{ uri: item.thumbnail }} style={styles.productImage} resizeMode="cover" />
    <Text style={styles.productTitle}>{item.title}</Text>
    <Text style={styles.productPrice}>${item.price}</Text>
  </View>
);

const App = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [usernameError, setUsernameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [phoneNumberError, setPhoneNumberError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [formError, setFormError] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [errorProducts, setErrorProducts] = useState<string | null>(null);
  const numColumns = 2;

  useEffect(() => {
    GoogleSignin.configure({
      webClientId: 'YOUR_WEB_CLIENT_ID', // Replace this!
      offlineAccess: false,
    });
  }, []);

  const googleSignIn = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();
      console.log('Google Info:', userInfo);
  ///    Alert.alert('Success!', `Signed in as ${userInfo?.user?.name || 'user'}`);
    } catch (error: any) {
      if (error.code === statusCodes.SIGN_IN_CANCELLED) {
        console.log('Cancelled by user');
      } else if (error.code === statusCodes.IN_PROGRESS) {
        console.log('Sign in in progress...');
      } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        Alert.alert('Error', 'Google Play Services not available or outdated.');
      } else {
        console.error('Google Sign-In Error:', error);
        Alert.alert('Oops!', 'Google sign-in failed.');
      }
    }
  };

  const validateInputs = () => {
    let valid = true;
    setUsernameError('');
    setEmailError('');
    setPhoneNumberError('');
    setPasswordError('');
    setFormError('');

    if (!username.trim()) {
      setUsernameError('Username, please!');
      valid = false;
    }

    if (!password.trim()) {
      setPasswordError('Gotta have a password!');
      valid = false;
    } else if (password.length < 8) {
      setPasswordError('Password needs at least 8 characters.');
      valid = false;
    }

    if (!isLogin) {
      if (!email.trim()) {
        setEmailError('Email is a must!');
        valid = false;
      } else if (!/\S+@\S+\.\S+/.test(email)) {
        setEmailError('Hmm, that doesn\'t look like an email.');
        valid = false;
      }

      if (!phoneNumber.trim()) {
        setPhoneNumberError('Phone number, please!');
        valid = false;
      } else if (!/^[0-9]{10}$/.test(phoneNumber)) {
        setPhoneNumberError('Needs to be 10 digits, no spaces!');
        valid = false;
      }
    }

    if (email.trim() && password.trim() && email.trim() === password.trim()) {
      setFormError('Email and password can\'t be the same, silly!');
      valid = false;
    }

    return valid;
  };

  const toggleForm = () => {
    setIsLogin(!isLogin);
    setUsername('');
    setEmail('');
    setPhoneNumber('');
    setPassword('');
    setUsernameError('');
    setEmailError('');
    setPhoneNumberError('');
    setPasswordError('');
    setFormError('');
  };

  const handleAuthAction = () => {
    if (validateInputs()) {
      const authType = isLogin ? 'Login' : 'Signup';
      const userData = { username, password, ...(isLogin ? {} : { email, phoneNumber }) };
      console.log(`${authType} attempt:`, userData);
      Alert.alert(`${authType} Attempt`, JSON.stringify(userData, null, 2));
      setUsername('');
      setEmail('');
      setPhoneNumber('');
      setPassword('');
      setFormError('');
    } else {
      Alert.alert('Hold up!', 'Looks like there are some errors to fix.');
    }
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('https://dummyjson.com/products');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setProducts(data.products);
      } catch (err: any) {
        setErrorProducts(err.message);
      } finally {
        setLoadingProducts(false);
      }
    };

    fetchProducts();
  }, []);

  const renderProductItem = ({ item }: { item: Product }) => <ProductItem item={item} />;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
       
        <View style={styles.authContainer}>
          <Text style={styles.heading}>{isLogin ? 'Welcome Back!' : 'Join the Fun!'}</Text>
          {!isLogin && <Text style={styles.subHeading}>Connect with friends today.</Text>}

          {formError && <Text style={styles.formError}>{formError}</Text>}

          <Text style={styles.label}>Username</Text>
          <TextInput
            style={[styles.input, usernameError && styles.errorInput]}
            placeholder="Your Username"
            value={username}
            onChangeText={setUsername}
            onBlur={() => !username.trim() && setUsernameError('Username, please!')}
          />
          {usernameError && <Text style={styles.error}>{usernameError}</Text>}

          {!isLogin && (
            <>
              <Text style={styles.label}>Email</Text>
              <TextInput
                style={[styles.input, emailError && styles.errorInput]}
                placeholder="Your Email"
                keyboardType="email-address"
                value={email}
                onChangeText={setEmail}
                onBlur={() => {
                  if (!email.trim()) {
                    setEmailError('Email is a must!');
                  } else if (!/\S+@\S+\.\S+/.test(email)) {
                    setEmailError('Hmm, that doesn\'t look like an email.');
                  }
                }}
              />
              {emailError && <Text style={styles.error}>{emailError}</Text>}

              <Text style={styles.label}>Phone (10 digits)</Text>
              <TextInput
                style={[styles.input, phoneNumberError && styles.errorInput]}
                placeholder="Your 10-digit Phone"
                keyboardType="phone-pad"
                value={phoneNumber}
                onChangeText={setPhoneNumber}
                maxLength={10}
                onBlur={() => {
                  if (!phoneNumber.trim()) {
                    setPhoneNumberError('Phone number, please!');
                  } else if (!/^[0-9]{10}$/.test(phoneNumber)) {
                    setPhoneNumberError('Needs to be 10 digits, no spaces!');
                  }
                }}
              />
              {phoneNumberError && <Text style={styles.error}>{phoneNumberError}</Text>}
            </>
          )}

          <Text style={styles.label}>Password</Text>
          <TextInput
            style={[styles.input, passwordError && styles.errorInput]}
            placeholder="Your Password (min 8 chars)"
            secureTextEntry={true}
            value={password}
            onChangeText={setPassword}
            onBlur={() => {
              if (!password.trim()) {
                setPasswordError('Gotta have a password!');
              } else if (password.length < 8) {
                setPasswordError('Password needs at least 8 characters.');
              }
            }}
          />
          {passwordError && <Text style={styles.error}>{passwordError}</Text>}

          <TouchableOpacity style={styles.button} onPress={handleAuthAction}>
            <Text style={styles.buttonText}>{isLogin ? 'Log In' : 'Sign Up'}</Text>
          </TouchableOpacity>

          {/* Google Sign-In Button */}
          {/* <GoogleSigninButton
            style={styles.googleButton}
            size={GoogleSigninButton.Size.Standard}
            color={GoogleSigninButton.Color.Light}
            onPress={googleSignIn}
            disabled={false}
          /> */}
        </View>
        <TouchableOpacity onPress={toggleForm} style={styles.toggleButton}>
          <Text style={styles.toggleText}>
            {isLogin ? 'New here? Sign up!' : 'Already have an account? Log in!'}
          </Text>
        </TouchableOpacity>

        {/* Product Grid Section */}
        <View style={styles.productGridContainer}>
          <Text style={styles.productGridHeader}>Awesome Products!</Text>
          {loadingProducts ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#007AFF" />
              <Text>Fetching goodies...</Text>
            </View>
          ) : errorProducts ? (
            <View style={styles.errorContainer}>
              <Text>Uh oh! Couldn't load products: {errorProducts}</Text>
            </View>
          ) : (
            <FlatList
              data={products}
              renderItem={renderProductItem}
              keyExtractor={(item) => item.id.toString()}
              numColumns={numColumns}
              contentContainerStyle={styles.productGridList}
            />
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f9f9f9',
  },
  toggleButton: {
    alignSelf: 'center',
    marginVertical: 15,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    backgroundColor: '#e0f7fa',
    borderWidth: 1,
    borderColor: '#b2ebf2',
  },
  toggleText: {
    color: '#00acc1',
    fontSize: 16,
    fontWeight: '500',
  },
  authContainer: {
    marginBottom: 25,
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
    color: '#263238',
  },
  subHeading: {
    fontSize: 16,
    color: '#78909c',
    textAlign: 'center',
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'left',
    marginBottom: 8,
    color: '#37474f',
  },
  input: {
    width: '100%',
    height: 45,
    borderColor: '#cfd8dc',
    borderWidth: 1,
    marginBottom: 15,
    paddingHorizontal: 12,
    borderRadius: 6,
    backgroundColor: '#eceff1',
    fontSize: 16,
    color: '#263238',
  },
  error: {
    color: '#d32f2f',
    marginBottom: 10,
    alignSelf: 'flex-start',
    fontSize: 14,
  },
  formError: {
    color: '#ef5350',
    backgroundColor: '#ffebee',
    padding: 12,
    borderRadius: 6,
    marginBottom: 15,
    textAlign: 'center',
    width: '100%',
  },
  button: {
    backgroundColor: '#00897b',
    paddingVertical: 14,
    borderRadius: 8,
    marginTop: 20,
    alignSelf: 'center',
    width: '100%',
    elevation: 2,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  errorInput: {
    borderColor: '#ef5350',
    backgroundColor: '#ffebee',
  },
  googleButton: {
    marginTop: 18,
    alignSelf: 'center',
  },
  productGridContainer: {
    flex: 1,
    marginTop: 25,
    paddingTop: 15,
  },
  productGridHeader: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
    color: '#263238',
  },
  productGridList: {
    paddingBottom: 20,
  },
  productItem: {
    flex: 0.5,
    backgroundColor: 'white',
    margin: 8,
    borderRadius: 8,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 2,
  },
  productImage: {
    width: '100%',
    height: 120,
  },
  productTitle: {
    padding: 10,
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#263238',
  },
  productPrice: {
    paddingHorizontal: 10,
    paddingBottom: 10,
    fontSize: 15,
    color: '#388e3c',
    textAlign: 'center',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
});

export default App;