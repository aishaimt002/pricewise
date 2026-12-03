
import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function TermsConditionsScreen() {
    const navigation = useNavigation();

    return (
        <View style={{ flex: 1, backgroundColor: '#FFFFFF', padding: 20 }}>

            {/* Header */}
            <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginTop: 40,
                marginBottom: 25,
            }}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <MaterialCommunityIcons
                        name="arrow-left"
                        size={26}
                        color="#164E3D"
                    />
                </TouchableOpacity>

                <Text style={{
                    fontSize: 20,
                    fontWeight: 'bold',
                    color: '#164E3D',
                    marginLeft: 16,
                }}>
                    Terms & Conditions
                </Text>
            </View>

            {/* Terms Content */}
            <ScrollView showsVerticalScrollIndicator={false}>

                <Text style={styles.paragraph}>
                    Welcome to PriceWise! These Terms and Conditions
                    govern your access to and use of the PriceWise
                    mobile application. By creating an account or using
                    the application, you agree to follow these terms.
                    If you do not agree with any part of these terms,
                    please discontinue using the application.
                </Text>

                <Text style={styles.heading}>1. Use of the Application</Text>

                <Text style={styles.paragraph}>
                    PriceWise is designed to help users calculate
                    discounted product prices and estimate potential
                    savings while shopping. The application allows
                    users to scan product barcodes, enter original
                    prices and discount percentages, calculate final
                    prices, and save their calculations for future
                    reference. You agree to use the application only
                    for lawful and intended purposes.
                </Text>

                <Text style={styles.heading}>2. User Accounts</Text>

                <Text style={styles.paragraph}>
                    Certain features of PriceWise require you to create
                    an account. You are responsible for providing
                    accurate account information and maintaining the
                    confidentiality of your login credentials. You
                    are also responsible for activities performed
                    through your account. If you suspect unauthorized
                    access to your account, you should take appropriate
                    steps to secure it.
                </Text>

                <Text style={styles.heading}>3. Barcode Scanning and Product Information</Text>

                <Text style={styles.paragraph}>
                    PriceWise uses barcode scanning to help identify
                    products and retrieve available product information.
                    Product details may not always be available,
                    complete, or accurate. Product names, brands,
                    categories, and images may depend on external
                    product databases. PriceWise does not guarantee
                    that every barcode will return a matching product
                    or accurate product information.
                </Text>

                <Text style={styles.heading}>4. Price and Discount Calculations</Text>

                <Text style={styles.paragraph}>
                    PriceWise calculates discounted prices based on
                    the original price and discount percentage entered
                    by the user. The accuracy of the calculated result
                    depends on the accuracy of the information provided.
                    You are responsible for checking the original
                    price and discount percentage against the actual
                    product label or store offer. PriceWise does not
                    guarantee that displayed calculations will match
                    the final price charged by a retailer.
                </Text>

                <Text style={styles.heading}>5. Saved Calculations and History</Text>

                <Text style={styles.paragraph}>
                    Users can choose to save their calculations to
                    their account. Saved calculations may appear in
                    the History, Dashboard, and Statistics sections
                    of the application. These records are intended
                    for personal reference and represent calculations
                    saved by the user. A saved calculation does not
                    confirm that a product was purchased or that the
                    displayed savings were actually achieved.
                </Text>

                <Text style={styles.heading}>6. User Responsibilities</Text>

                <Text style={styles.paragraph}>
                    You agree not to misuse PriceWise, attempt to
                    access another user's account, interfere with
                    the application's functionality, or use the
                    application for unlawful activities. You should
                    ensure that information entered into the
                    application is accurate and avoid sharing your
                    account credentials with others.
                </Text>

                <Text style={styles.heading}>7. Data and Service Availability</Text>

                <Text style={styles.paragraph}>
                    PriceWise relies on internet connectivity and
                    supporting services to provide account access,
                    product information, and data storage. We cannot
                    guarantee uninterrupted availability of all
                    features. Temporary outages, technical issues,
                    maintenance, or third-party service changes may
                    affect the application's functionality.
                </Text>

                <Text style={styles.heading}>8. Third-Party Services</Text>

                <Text style={styles.paragraph}>
                    Some application features may rely on third-party
                    services, including authentication, cloud storage,
                    and product information providers. These services
                    may be subject to their own terms and privacy
                    policies. PriceWise is not responsible for the
                    independent operation or policies of third-party
                    services.
                </Text>

                <Text style={styles.heading}>9. Limitation of Liability</Text>

                <Text style={styles.paragraph}>
                    PriceWise is provided as a shopping assistance
                    and calculation tool. To the extent permitted
                    by applicable law, the application and its
                    developers are not responsible for financial
                    losses, incorrect prices entered by users,
                    inaccurate third-party product information,
                    retailer pricing differences, or decisions made
                    solely on the basis of the application's
                    calculations.
                </Text>

                <Text style={styles.heading}>10. Changes to These Terms</Text>

                <Text style={styles.paragraph}>
                    These Terms and Conditions may be updated from
                    time to time to reflect changes in the application,
                    its features, or applicable requirements. Updated
                    terms will be made available within the application.
                    Continued use of PriceWise after changes take
                    effect indicates acceptance of the updated terms,
                    where permitted by applicable law.
                </Text>

                <Text style={styles.heading}>11. Contact and Support</Text>

                <Text style={styles.paragraph}>
                    If you have questions, concerns, or feedback
                    regarding these Terms and Conditions or the
                    PriceWise application, you can contact the
                    application support team through the available
                    support channels.
                </Text>

                <Text style={styles.paragraph}>
                    By continuing to use PriceWise, you acknowledge
                    that you have read and understood these Terms
                    and Conditions.
                </Text>

            </ScrollView>
        </View>
    );
}

const styles = {
    heading: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#164E3D',
        marginBottom: 10,
        marginTop: 8,
    },
    paragraph: {
        fontSize: 14,
        lineHeight: 23,
        color: '#718079',
        marginBottom: 20,
        textAlign: 'justify',
    },
};
