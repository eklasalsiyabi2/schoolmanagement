import React from 'react'
import { supabase } from '../Database';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, ToastAndroid } from 'react-native';
import {launchImageLibrary} from 'react-native-image-picker';
import DatePicker from 'react-native-date-picker';
import CustomHeader from '../CustomHeader';

export default function NewEvent({ navigation }) {
    const [title, setTitle] = React.useState("");
    const [content, setContent] = React.useState("");
    const [date, setDate] = React.useState(new Date());
    const [open, setOpen] = React.useState(false)
    const [image, setImage] = React.useState('');
    const [loading, setLoading] = React.useState(null);
    const [errorMessage, setErrorMessage] = React.useState(null);

    const handleAdd = async () => {
        setErrorMessage(null);

        if(title == "" || content == "" || date == ""){
            setErrorMessage("Please all required fields.");
            return false;
        }
        
        try {
            let { data: event, error } = await supabase
                .from('events')
                .insert([{
                    title: title,
                    content: content,
                    date: date.toLocaleDateString("en-GB"),
                    image: image
                }]);

            console.log(error)
                
            if(error){
                setErrorMessage("Something went wrong.");
            } else {
                ToastAndroid.showWithGravityAndOffset(
                    'Creation Successful.',
                    ToastAndroid.SHORT,
                    ToastAndroid.BOTTOM,
                    25,
                    50,
                );
                navigation.navigate("Events List");
            }
        } catch (error) {
            console.log(error)

            setErrorMessage("Something went wrong.");
        }
        
    }

  const handleUpload = () => {
    launchImageLibrary({mediaType: 'photo'}, async response => {
      
      if (response.assets && response.assets.length > 0) {
        const uri = response.assets[0].uri;
        const extension = uri.split('.').pop();
        const fileName = Date.now() + '.' + extension;

        setImage(fileName);

        const formData = new FormData();

        formData.append('file', {
          name: fileName,
          type: 'image/' + extension,
          uri: uri,
        });

        supabase.storage
          .from('files')
          .upload(`${fileName}`, formData)
          .then(data => {            
            setMsg('Image uploaded.');
          })
          .catch(error => {            
            setMsg('Error while uploading image.');
          });
      }
    });
  };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
                <CustomHeader navigation={navigation} />
                <View style={styles.card}>
            <Text style={styles.title}>Create New Event</Text>

            <TextInput 
                value={title} 
                onChangeText={setTitle} 
                placeholder="Event Title" 
                style={styles.input} 
                placeholderTextColor="#999"
            />
            
            <TextInput 
                value={content} 
                onChangeText={setContent} 
                placeholder="Event Description" 
                style={[styles.input, styles.textArea]} 
                multiline
                numberOfLines={4}
                placeholderTextColor="#999"
            />

            <Text style={styles.label}>Event Date</Text>
            <TouchableOpacity onPress={() => setOpen(true)} style={styles.datePickerButton}>
                <Text style={styles.datePickerButtonText}>{date.toLocaleDateString("en-GB")}</Text>
            </TouchableOpacity>
            <DatePicker
                modal
                open={open}
                date={date}
                mode="date"
                onConfirm={(date) => {
                    setOpen(false)
                    setDate(date)
                }}
                onCancel={() => {
                    setOpen(false)
                }}
            />

            <Text style={styles.label}>Event Image</Text>
            <TouchableOpacity onPress={handleUpload} style={styles.uploadButton}>
                <Text style={styles.uploadButtonText}>{image ? `Image Selected: ${image}` : 'Select Image'}</Text>
            </TouchableOpacity>

            {errorMessage && <Text style={styles.errorMessage}>{errorMessage}</Text>}

            <TouchableOpacity onPress={handleAdd} style={styles.button}>
                <Text style={styles.buttonText}>Create Event</Text>
            </TouchableOpacity>
        </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f0f2f5',
    },
    contentContainer: {
        flexGrow: 1,
        justifyContent: 'center',
        padding: 20,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 25,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#333',
        textAlign: 'center',
        marginBottom: 25,
    },
    label: {
        fontSize: 14,
        color: '#444',
        marginBottom: 8,
        fontWeight: '500',
    },
    input: {
        backgroundColor: '#f9f9f9',
        borderRadius: 8,
        padding: 15,
        fontSize: 16,
        color: '#333',
        borderWidth: 1,
        borderColor: '#eee',
        marginBottom: 15,
    },
    textArea: {
        height: 100,
        textAlignVertical: 'top',
    },
    datePickerButton: {
        backgroundColor: '#f9f9f9',
        borderRadius: 8,
        padding: 15,
        borderWidth: 1,
        borderColor: '#eee',
        alignItems: 'center',
        marginBottom: 15,
    },
    datePickerButtonText: {
        fontSize: 16,
        color: '#333',
    },
    uploadButton: {
        backgroundColor: '#e9f5f8',
        borderRadius: 8,
        padding: 15,
        borderWidth: 1,
        borderColor: '#d0e8ee',
        alignItems: 'center',
        marginBottom: 20,
    },
    uploadButtonText: {
        fontSize: 16,
        color: '#0b89b2',
        fontWeight: 'bold',
    },
    button: {
        backgroundColor: '#0b89b2',
        borderRadius: 12,
        paddingVertical: 15,
        alignItems: 'center',
        marginTop: 10,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    errorMessage: {
        color: "#c0392b",
        padding: 10,
        marginVertical: 10,
        backgroundColor: "#fbe9e7",
        borderRadius: 8,
        textAlign: 'center',
        fontWeight: '500',
    }
});
