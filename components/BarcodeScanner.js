import { useState, useRef, useCallback } from 'react';

import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity
} from 'react-native';

import {
    CameraView,
    useCameraPermissions
} from 'expo-camera';
//CamerView: Displays the live cemra feed.
//useCameraPermissions: Chcks whether the application has permission to access the camera and provide a function to request access for camera

import {
    useNavigation,
    useFocusEffect //executes an effect when a screen focused on object 
} from '@react-navigation/native';

export default function BarcodeScanner() {

    const navigation = useNavigation();

    const [permission, requestPermission] =
        useCameraPermissions();

    const [scanned, setScanned] = useState(false);

    const scanLock = useRef(false);

    // Reset scanner whenever screen becomes active
    useFocusEffect(
        useCallback(() => {

            scanLock.current = false;
            setScanned(false);

            return () => {};

        }, [])
    );

    // Handle barcode and QR scanning
    const handleBarcodeScanned = ({ type, data }) => {

        //detect if the barcode is scanned for the first time or not 
        //act as a safeguard: If the barcode is not scanned then scan again or if it is already scanned then show don't allow to scann
        if (scanLock.current) return;

        scanLock.current = true;

        setScanned(true);

        console.log('Code Type:', type);
        console.log('Scanned Data:', data);

        navigation.navigate('ProductDetails', {
            codeType: type,
            scannedData: data
        });
    };

    // this checks whether the permission information has loaded. If i hasn't loaded yet, the component temporarily renders an empty view 
    if (!permission) {
        return <View />;
    }

    // Camera permission request
    if (!permission.granted) {

        return (
            <View style={styles.permissionContainer}>

                <Text style={styles.permissionText}>
                    Camera permission is required.
                </Text>

                <TouchableOpacity
                    onPress={requestPermission}
                    style={styles.grantedButton}
                >
                    <Text style={styles.buttonText}>
                        Grant Permission
                    </Text>
                </TouchableOpacity>

            </View>
        );
    }

    return (

        <View style={styles.container}>

            <CameraView
                style={StyleSheet.absoluteFill}
                facing="back"


                //if scanned is false, the barcode scanning call back is enable 
                //if scanned is true, the callback is disabled 
                onBarcodeScanned={
                    scanned ? undefined : handleBarcodeScanned
                }

                //allow all the types of barcodes to scann and return their type based on detection
                barcodeScannerSettings={{
                    barcodeTypes: [
                        'qr',
                        'ean13',
                        'ean8',
                        'upc_a',
                        'upc_e',
                        'code128',
                        'code39',
                        'pdf417',
                        'datamatrix',
                        'aztec',
                        'itf14'
                    ]
                }}
            />

            <View style={styles.overlay}>

                <Text style={styles.heading}>
                    Scan Your Product
                </Text>

                <View style={styles.scanFrame} />

                <Text style={styles.instruction}>
                    Align the barcode or QR code inside the frame
                </Text>

                {scanned && (

                    <TouchableOpacity
                        style={styles.button}
                        onPress={() => {

                            scanLock.current = false;
                            setScanned(false);

                        }}
                    >

                        <Text style={styles.buttonText}>
                            Scan Again
                        </Text>

                    </TouchableOpacity>

                )}

            </View>

        </View>

    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: 'black'
    },

    permissionContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#c1d2ca'
    },

    permissionText: {
        fontSize: 14,
        fontWeight: 'bold',
        color: 'white'
    },

    overlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },

    heading: {
        color: 'white',
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 40
    },

    scanFrame: {
        width: 280,
        height: 150,
        borderWidth: 3,
        borderColor: '#39D98A',
        borderRadius: 12
    },

    instruction: {
        color: 'white',
        marginTop: 25,
        fontSize: 16,
        textAlign: 'center',
        paddingHorizontal: 20
    },

    button: {
        backgroundColor: '#164E3D',
        padding: 15,
        borderRadius: 10,
        marginTop: 30
    },

    buttonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16
    },

    grantedButton: {
        backgroundColor: '#164E3D',
        borderRadius: 12,
        padding: 12,
        marginTop: 20
    }

});
