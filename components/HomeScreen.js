import { View, Text, Image, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import SwitchableTabs from './SwitchableTabs';
import { useEffect, useState } from 'react';
import { TextInput } from 'react-native-paper';
import { Button } from 'react-native-paper';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth, db } from '../firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import DashboardScreen from './DashboardScreen';
import { Snackbar } from 'react-native-paper';
import { sendPasswordResetEmail } from 'firebase/auth';
//firestore getdoc() -> get currently logged in user 
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';

export default function HomeScreen({ navigation }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [activeTab, setActiveTab] = useState('Login') //user can have one active tab at a time 
    const [name, setName] = useState('');
    const [confirmPassword, setconfirmPassword] = useState('');
    const [snackbarVisible, setSnackbarVisible] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState('');

    // const handleSignup = async () => {
    //     try {
    //         const userCredential = await createUserWithEmailAndPassword(
    //             auth,
    //             email.trim(),
    //             password
    //         );
    //         Alert.alert(
    //             'Login successfully',
    //             'Welcome back to Pricewise'
    //         );
    //         setSnackbarMessage('Account created successfully!');
    //         setSnackbarVisible(true);
    //         console.log('User UID:', userCredential.user.uid);
    //         console.log('User Email:', userCredential.user.email);
    //     }
    //     catch (error) {
    //         let errorMessage = 'Something went wrong. please try again.';
    //         if (error.code === 'auth/too-many-requests') {
    //             errorMessage = 'Too many attempt. Please try again later.'
    //         }
    //         setSnackbarMessage(errorMessage);
    //         setSnackbarVisible(true);
    //     }
    // }

    const handleSignup = async () => {
        try {
            const userCredential = await createUserWithEmailAndPassword(
                auth,
                email.trim(),
                password,
                //name: correction we don't have to pass this as a credentials 
            );
            const usergeneratedId = userCredential.user.uid;
            const docRef = doc(db, "users", usergeneratedId);
            // const docSnap = await setDoc(docRef);: correction this is wrong 
            await setDoc(docRef, {
                displayName: name.trim(),
                email: userCredential.user.email,
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp()
            })
            setSnackbarMessage('Account created successfully');
            setSnackbarVisible(true);
            console.log("User ID -> Coming from firebase authentiation", userCredential.user.uid);

            const docSnap = await getDoc(docRef);
            if (docSnap.exists()) {
                console.log("User profile retrieved successfully!");
                console.log("Document data:", docSnap.data());
            } else {
                console.log("No user profile found in Firestore.");
            }
        }
        catch (error) {
            let errorMessage = 'Something went wrong. Please try again.';
            if (error.code === 'auth/too-many-requests') {
                errorMessage = 'Too many attempt. Please try again later.'
            }
            setSnackbarMessage(errorMessage);
            setSnackbarVisible(true);
        }
    }

    const handleLogin = async () => {
        try {
            const userCredential = await signInWithEmailAndPassword(
                auth,
                email.trim(),
                password
            );
            setSnackbarMessage('Login successfully');
            setSnackbarVisible(true);
            console.log('User UID:', userCredential.user.uid);
            navigation.navigate('DashboardScreen')
        }
        catch (error) {
            let errorMessage = 'Something went wrong. please try again.';
            if (error.code === 'auth/invalid-credential') {
                errorMessage = 'Invalid email or password';
            }
            else if (error.code === 'auth/invalid-email') {
                errorMessage = 'Please enter a valid email address.';
            }
            else if (error.code === 'auth/too-many-requests') {
                errorMessage = 'Too many attempt. Please try again later.'
            }
            setSnackbarMessage(errorMessage);
            setSnackbarVisible(true);

        }
    }

    const handleForgotPassword = async () => {
        if (!email.trim()) //if user don't enter the email or click on forgot password then show the error 
        {
            setSnackbarMessage('Please enter your email address to rest the password');
            setSnackbarVisible(true);
            return;
        }
        try {
            await sendPasswordResetEmail(auth, email.trim());
            setSnackbarMessage('If an account exits for this email, a password rest link will be sent. ');
            setSnackbarVisible(true);
        }
        catch (error) {
            console.log('Password rest error:', error.code);
            let message = ('Unable to send password rest email. please try again later.');
            if (error.code === 'auth/invalid-email') {
                message = 'Please enter a valid email address.';
            }
            else if (error.code === 'auth/too-many-requests') {
                message = 'Too many attempts. Please try again later.'
            }
            setSnackbarMessage(message);
            setSnackbarVisible(true);
        }
    }
    const getCurrentUserProfile = async (currentUser) => {
        try {
            // 3. Get the user's UID
            const uid = currentUser.uid;

            // 4. Create a reference to the user's Firestore document
            const docRef = doc(db, "users", uid);

            // 5. Retrieve the document
            const docSnap = await getDoc(docRef);

            // 6. Check whether the document exists
            if (docSnap.exists()) {
                console.log("User profile retrieved successfully!");
                console.log("Document data:", docSnap.data());
            } else {
                console.log("No user profile found in Firestore.");
            }

        } catch (error) {
            console.error("Error retrieving user profile:", error);
        }
    };

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                console.log("Authenticated user:", user.uid);
                getCurrentUserProfile(user);
            }
            else {
                console.log("No authenticated user found.");
            }
        });
        return unsubscribe;
    }, []);

    return (
        <View style={styles.container}>
            {/* headerMain: session 01 */}
            <View style={styles.headerMain}>
                <View style={styles.innercontainer}>
                    <Image source={require('../assets/barcode.png')} style={styles.barcodeImage} />
                </View>
                <View style={styles.content}>
                    <Text style={styles.heading}>PriceWise</Text>
                    <Text style={styles.title}>Scan, Calculate, Save</Text>
                </View>
            </View>
            {/* session 02: LoginFunctionality */}
            <View style={styles.fieldsContainer}>
                <View style={styles.secondarytText}>
                    <Text style={styles.welcomeText}>WELCOME</Text>
                    <Text style={styles.subtitle}>Good to see you again</Text>
                    <Text style={styles.subtitle2}>Smart Shopping starts with every scan.</Text>
                    <SwitchableTabs activeTab={activeTab} setActiveTab={setActiveTab} />
                    {activeTab == 'Login' ? (
                        <View>
                            <View style={{ gap: 2, marginTop: 24 }}>
                                <Text style={{ fontSize: 12, fontWeight: 'bold' }}>Email Address</Text>
                                <TextInput
                                    label="alex@sample.com"
                                    value={email}
                                    onChangeText={setEmail}
                                    mode='outlined'
                                    outlineColor='#daded2'
                                    activeOutlineColor='#164E3D'
                                    textColor='#000000'
                                    style={{
                                        backgroundColor: '#F0F2EC',
                                        borderRadius: 12,
                                    }}
                                />
                            </View>
                            <View style={{ gap: 2, marginTop: 12 }}>
                                <Text style={{ fontSize: 12, fontWeight: 'bold' }}>Password</Text>
                                <TextInput
                                    label="**************"
                                    value={password}
                                    onChangeText={setPassword}
                                    mode='outlined'
                                    outlineColor='#daded2'
                                    activeOutlineColor='#164E3D'
                                    textColor='#000000'
                                    style={{
                                        backgroundColor: '#F0F2EC',
                                        borderRadius: 12,
                                    }}
                                />
                                <TouchableOpacity onPress={handleForgotPassword}>
                                    <Text style={{
                                        marginTop: 12, fontSize: 12, fontWeight: 'bold',
                                        color: '#164E3D', left: 230
                                    }}>Forgot Password?</Text>
                                </TouchableOpacity>
                            </View>
                            <Button
                                onPress={handleLogin}
                                mode="contained"
                                buttonColor="#164E3D"
                                textColor="#FFFFFF"
                                contentStyle={{
                                    height: 44,
                                    justifyContent: 'center'
                                }}
                                labelStyle={{
                                    fontSize: 16,
                                    fontWeight: '600'
                                }}
                                style={{
                                    borderRadius: 8,
                                    top: 20,
                                    marginBottom: 20
                                }}
                            >
                                Log In
                            </Button>
                            <Snackbar
                                visible={snackbarVisible}
                                onDismiss={() => setSnackbarVisible(false)}
                                duration={3000}
                                action={{
                                    label: 'Dismiss',
                                    onPress: () => setSnackbarVisible(false),
                                }}
                                style={{
                                    width: 380,
                                    minHeight: 60,
                                    top: 340,
                                    right: 22,
                                }}
                            >
                                <Text
                                    style={{
                                        flexShrink: 1,
                                        flexWrap: 'wrap',
                                        color: 'white',
                                    }}
                                >
                                    {snackbarMessage}
                                </Text>
                            </Snackbar>
                        </View>
                    ) : (
                        <View>
                            <View style={{ gap: 2, marginTop: 24 }}>
                                <Text style={{ fontSize: 12, fontWeight: 'bold' }}>Full Name</Text>
                                <TextInput
                                    label="Alex Morgan"
                                    value={name}
                                    onChangeText={setName}
                                    mode='outlined'
                                    outlineColor='#daded2'
                                    activeOutlineColor='#164E3D'
                                    textColor='#000000'
                                    style={{
                                        backgroundColor: '#F0F2EC',
                                        borderRadius: 12
                                    }}
                                />
                            </View>
                            <View style={{ gap: 2, marginTop: 24 }}>
                                <Text style={{ fontSize: 12, fontWeight: 'bold' }}>Email Address</Text>
                                <TextInput
                                    label="alex@sample.com"
                                    value={email}
                                    onChangeText={setEmail}
                                    mode='outlined'
                                    outlineColor='#daded2'
                                    activeOutlineColor='#164E3D'
                                    textColor='#000000'
                                    style={{
                                        backgroundColor: '#F0F2EC',
                                        borderRadius: 12,
                                    }}
                                />
                            </View>
                            <View style={{ gap: 2, marginTop: 12 }}>
                                <Text style={{ fontSize: 12, fontWeight: 'bold' }}>Password</Text>
                                <TextInput
                                    label="**************"
                                    value={password}
                                    onChangeText={setPassword}
                                    mode='outlined'
                                    outlineColor='#daded2'
                                    activeOutlineColor='#164E3D'
                                    textColor='#000000'
                                    style={{
                                        backgroundColor: '#F0F2EC',
                                        borderRadius: 12,
                                    }}
                                />
                            </View>
                            <View style={{ gap: 2, marginTop: 12 }}>
                                <Text style={{ fontSize: 12, fontWeight: 'bold' }}>Confirm Password</Text>
                                <TextInput
                                    label="Repeat your password"
                                    value={confirmPassword}
                                    onChangeText={setconfirmPassword}
                                    mode='outlined'
                                    outlineColor='#daded2'
                                    activeOutlineColor='#164E3D'
                                    textColor='#000000'
                                    style={{
                                        backgroundColor: '#F0F2EC',
                                        borderRadius: 12,
                                    }}
                                />
                            </View>
                            <Button
                                onPress={handleSignup}
                                mode="contained"
                                buttonColor="#164E3D"
                                textColor="#FFFFFF"
                                contentStyle={{
                                    height: 44,
                                    justifyContent: 'center'
                                }}
                                labelStyle={{
                                    fontSize: 16,
                                    fontWeight: '600'
                                }}
                                style={{
                                    borderRadius: 8,
                                    top: 20,
                                    marginBottom: 20
                                }}
                            >
                                Create Account
                            </Button>
                        </View>
                    )}
                </View>
            </View>
            <Text style={{ fontSize: 10, fontWeight: 'bold', color: '#718079', top: 20, left: 55 }}>By Continuing you agree to our Terms and Privacy Policy</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#F8F7F2'
    },
    headerMain: {
        paddingLeft: 16,
        paddingRight: 16,
        paddingTop: 55,
        paddingBottom: 20,
        flexDirection: 'row',
        gap: 12
    },
    innercontainer: {
        backgroundColor: '#164E3D',
        padding: 16,
        borderRadius: 12,
        width: 60
    },
    barcodeImage: {
        width: 35,
        alignSelf: 'center'
    },
    content: {
        paddingLeft: 4,
        paddingTop: 6,
        gap: 2
    },
    heading: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    title: {
        fontSize: 12,
        letterSpacing: 1,
        color: '#718079'
    },
    fieldsContainer: {
        backgroundColor: 'white',
        paddingLeft: 20,
        paddingRight: 20,
        paddingTop: 20,
        borderRadius: 12,
        paddingBottom: 24
    },
    secondarytText: {
        gap: 4
    },
    welcomeText: {
        color: '#164E3D',
        fontSize: 11,
        fontWeight: 'bold'
    },
    subtitle: {
        fontSize: 18,
        fontWeight: 'semibold'
    },
    subtitle2: {
        fontSize: 12,
        letterSpacing: 0.2,
        fontWeight: 'semibold',
        color: '#718079'
    }
})

