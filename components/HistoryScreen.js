import { View, Text, StyleSheet, TouchableOpacit, Image, FlatList, ActivityIndicator } from "react-native";
import { useState, useEffect } from "react";
import { collection, onSnapshot, query, orderBy} from 'firebase/firestore';
import { auth, db} from '../firebase';
import { MaterialCommunityIcons } from '@expo/vector-icons';


export default function HistoryScreen() {
    // const [calculate, setCalculatedValue] = useState('');
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(''); 

    //fetch saved calculations for the logged in user 
    useEffect(() => {
        //check the current user is logged in or not
        const currentUser = auth.currentUser;
        if(!currentUser){
            setError('Please log in to view your history');
            setLoading(false);
            return;
        }
        
        //reference to the user's history collection in Firestore
        const historyRef = collection(db, 'users', currentUser.uid, 'history');
        //query to order the history by timestamp in descending order
        const historyQuery = query(historyRef, orderBy('timestamp', 'desc'));

        //subscribe to the history collection and listen for real-time updates
        //unsubscribe from the listener when the component unmounts to prevent memory leaks
        //componet unmounts means when the user navigates away from the screen or the component is removed from the UI
        //snapshot is a real-time listener that listens for changes in the Firestore collection and updates the state accordingly
        const unsubscribe = onSnapshot(historyQuery, (snapshot) =>{
            const historyDate = snapshot.docs.map(doc => ({ 
                id: doc.id, //get the document ID
                ...doc.data() //get the document data and spread it into the object 
            }));
            setHistory(historyDate);
            setLoading(false);
            setError('');

        }, (error) => {
            console.error('Error fetching history:', error);
            setError('Failed to fetch history');
            setLoading(false);
            setError('Failed to fetch history');
        })
        return unsubscribe;
    }, []);

    //if timestamp is not available, return 'Date unavailable', otherwise format the timestamp to a readable date string
    const formatDate = (timestamp) => {
        if(!timestamp?.toDate) {
            return 'Date unavailable';
        }
        return timestamp.toDate().toLocalString('en-PK', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            hour: 'numeric',
            minute: '2-digit',
        });
    };

      // Render saved calculation
    const renderHistoryItem = ({ item }) => (
        <View style={styles.wallet}>

            {/* Barcode and date */}
            <View style={styles.walletHeader}>
                <View style={styles.walletIcon}>
                    <MaterialCommunityIcons
                        name="barcode-scan"
                        size={23}
                        color="#164E3D"
                    />
                </View>

                <View style={styles.walletContent}>
                    <Text style={styles.walletTitle}>
                        {item.barcode}
                    </Text>

                    <Text style={styles.walletDate}>
                        {formatDate(item.createdAt)}
                    </Text>
                </View>

                <View style={styles.discountBadge}>
                    <Text style={styles.discountBadgeText}>
                        {item.discountPercentage}% OFF
                    </Text>
                </View>
            </View>

            <View style={styles.divider} />

            {/* Price details */}
            <View style={styles.priceRow}>
                <View>
                    <Text style={styles.detailLabel}>
                        Original Price
                    </Text>

                    <Text style={styles.detailValue}>
                        Rs. {Number(item.originalPrice).toFixed(2)}
                    </Text>
                </View>

                <View>
                    <Text style={styles.detailLabel}>
                        Final Price
                    </Text>

                    <Text style={styles.finalPrice}>
                        Rs. {Number(item.finalPrice).toFixed(2)}
                    </Text>
                </View>
            </View>

            {/* Savings */}
            <View style={styles.savingsRow}>
                <Text style={styles.savingsLabel}>
                    You saved
                </Text>

                <Text style={styles.savingsValue}>
                    Rs. {Number(item.savings).toFixed(2)}
                </Text>
            </View>

        </View>
    );

    return (
        <View style={styles.container}>

            {/* Screen heading */}
            <View style={styles.firstSession}>
                <Text style={styles.heading}>
                    Calculation History
                </Text>

                <Text style={styles.subtitle}>
                    {history.length} Saved Calculations
                </Text>
            </View>

            {/* Loading, error, or history list */}
            {loading ? (
                <ActivityIndicator
                    size="large"
                    color="#164E3D"
                    style={styles.loader}
                />
            ) : error ? (
                <Text style={styles.emptyText}>
                    {error}
                </Text>
            ) : (
                <FlatList
                    data={history}
                    keyExtractor={(item) => item.id}
                    renderItem={renderHistoryItem}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                    ListEmptyComponent={
                        <View style={styles.emptyContainer}>
                            <MaterialCommunityIcons
                                name="history"
                                size={42}
                                color="#A0AAA3"
                            />

                            <Text style={styles.emptyTitle}>
                                No saved calculations yet
                            </Text>

                            <Text style={styles.emptyDescription}>
                                Scan a product and save your first calculation
                                to see it here.
                            </Text>
                        </View>
                    }
                />
            )}

        </View>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#F8F9F6',
        paddingHorizontal: 20,
        paddingTop: 50,
    },

    firstSession: {
        marginBottom: 18,
    },

    heading: {
        fontSize: 16,
        fontWeight: 'bold',
        letterSpacing: 1,
        color: '#164E3D',
    },

    subtitle: {
        fontSize: 12,
        color: '#718079',
        marginTop: 5,
    },

    listContent: {
        paddingBottom: 20,
        gap: 12,
    },

    wallet: {
        backgroundColor: '#FFFFFF',
        borderRadius: 14,
        padding: 14,
        borderWidth: 1,
        borderColor: '#E5E9E3',
    },

    walletHeader: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    walletIcon: {
        width: 42,
        height: 42,
        borderRadius: 12,
        backgroundColor: '#E8F0EB',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },

    walletContent: {
        flex: 1,
    },

    walletTitle: {
        fontSize: 13,
        fontWeight: 'bold',
        color: '#26352E',
    },

    walletDate: {
        fontSize: 11,
        color: '#718079',
        marginTop: 5,
    },

    discountBadge: {
        backgroundColor: '#E8F0EB',
        paddingHorizontal: 9,
        paddingVertical: 6,
        borderRadius: 8,
    },

    discountBadgeText: {
        fontSize: 10,
        fontWeight: 'bold',
        color: '#164E3D',
    },

    divider: {
        height: 1,
        backgroundColor: '#E8ECE7',
        marginVertical: 14,
    },

    priceRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },

    detailLabel: {
        fontSize: 11,
        color: '#718079',
        marginBottom: 5,
    },

    detailValue: {
        fontSize: 13,
        fontWeight: '600',
        color: '#26352E',
    },

    finalPrice: {
        fontSize: 13,
        fontWeight: 'bold',
        color: '#164E3D',
    },

    savingsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: '#F0F5F0',
        padding: 10,
        borderRadius: 8,
        marginTop: 14,
    },

    savingsLabel: {
        fontSize: 12,
        color: '#52665A',
    },

    savingsValue: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#328354',
    },

    loader: {
        marginTop: 40,
    },

    emptyContainer: {
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 45,
    },

    emptyTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#26352E',
        marginTop: 12,
        textAlign: 'center',
    },

    emptyDescription: {
        fontSize: 12,
        color: '#718079',
        textAlign: 'center',
        marginTop: 6,
        lineHeight: 19,
    },

    emptyText: {
        textAlign: 'center',
        color: '#718079',
        fontSize: 13,
        marginTop: 40,
    },

});