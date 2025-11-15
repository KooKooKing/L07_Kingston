import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
    return (
        <View style={styles.container}>
            <Text style={{ fontSize: 20 }}>Values</Text>
            <Text style={{ color: 'green' }}>Excellence</Text>
            <Text style={{ backgroundColor: 'yellow' }}>Customer-Centric</Text>
            <Text>Integrity</Text>
            <Text style={{ backgroundColor: 'black', color: 'white' }}>Enterprising</Text>


            <Exercise2 />

            <StatusBar style="auto" />
        </View>
    );
}

const Exercise2 = () => {
    return (
        <View>
            <View style={styles.greenBox}>
                <Text style={[styles.boxText, styles.title]}>Child One</Text>
            </View>

            <View style={styles.greenBox}>
                <Text style={styles.boxText}>Child Two</Text>
            </View>

            <View style={styles.greenBox}>
                <Text style={styles.boxText}>Child Three</Text>
            </View>
        </View>
    );
};


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'left',
        justifyContent: 'center',
    },
    greenBox: {
        width: 100,
        height: 100,
        marginTop: 30,
        backgroundColor: 'green',
        borderColor: 'black',
        borderWidth: 1,
    },
    boxText: {
        textAlign: 'center',
        color: 'white',
    },
    title: {
        fontWeight: 'bold',
    },
});
