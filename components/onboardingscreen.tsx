// import React, { useState, useRef } from 'react';
// import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions, Image } from 'react-native';

// // Get the device's screen width for proper slide dimensions
// const { width } = Dimensions.get('window');

// // Array of data for each onboarding slide
// const onboardingData = [
//   {
//     id: '1',
//     title: 'Welcome to Our App!',
//     description: 'Discover amazing features and benefits designed just for you.',
//     image: require('../../assets/onboarding1.png'), // Path to your first image
//   },
//   {
//     id: '2',
//     title: 'Explore Key Features',
//     description: 'Learn how to navigate and use our core functionalities with ease.',
//     image: require('../../assets/onboarding2.png'), // Path to your second image
//   },
//   {
//     id: '3',
//     title: 'Get Started Today',
//     description: 'Ready to unlock the full potential? Tap the button below to begin!',
//     image: require('../../assets/onboarding3.png'), // Path to your third image
//   },
//   // You can add more slides here by adding more objects to this array
// ];

// const OnboardingScreen = ({ navigation }) => {
//   // State to keep track of the current slide index
//   const [currentSlide, setCurrentSlide] = useState(0);
//   // Ref for the ScrollView to enable programmatic scrolling
//   const scrollViewRef = useRef(null);

//   // Function to handle moving to the next slide
//   const goToNextSlide = () => {
//     if (currentSlide < onboardingData.length - 1) {
//       scrollViewRef.current?.scrollTo({
//         x: (currentSlide + 1) * width,
//         animated: true,
//       });
//       setCurrentSlide(currentSlide + 1);
//     } else {
//       // If it's the last slide, navigate to the main app
//       handleDone();
//     }
//   };

//   // Function to handle the "Get Started" button press
//   const handleDone = () => {
//     console.log('Onboarding Done');
//     // In a real app, you would likely save a flag (e.g., using AsyncStorage)
//     // to indicate that the user has completed onboarding, so you don't show it again.
//     navigation.replace('MainApp'); // Navigate to your main application screen
//   };

//   // Function to handle the "Skip" button press
//   const handleSkip = () => {
//     console.log('Onboarding Skipped');
//     // Similar to handleDone, you'd save the onboarding status.
//     navigation.replace('MainApp'); // Navigate to your main application screen
//   };

//   // Function called when the ScrollView is scrolled
//   const onScroll = (event) => {
//     // Calculate the current slide index based on the horizontal scroll offset
//     const contentOffset = event.nativeEvent.contentOffset.x;
//     const slideIndex = Math.round(contentOffset / width);
//     setCurrentSlide(slideIndex);
//   };

//   return (
//     <View style={styles.container}>
//       {/* ScrollView to display the onboarding slides horizontally */}
//       <ScrollView
//         ref={scrollViewRef}
//         horizontal
//         pagingEnabled // Enables snapping between slides
//         showsHorizontalScrollIndicator={false} // Hide the horizontal scroll bar
//         onScroll={onScroll} // Call onScroll function when scrolling
//         scrollEventThrottle={200} // Control how often the onScroll event is fired
//       >
//         {/* Map through the onboarding data to render each slide */}
//         {onboardingData.map((slide) => (
//           <View key={slide.id} style={[styles.slide, { width }]}>
//             {/* Display the image if it exists in the data */}
//             {slide.image && (
//               <Image source={slide.image} style={styles.image} resizeMode="contain" />
//             )}
//             {/* Display the title */}
//             <Text style={styles.slideTitle}>{slide.title}</Text>
//             {/* Display the description */}
//             <Text style={styles.slideDescription}>{slide.description}</Text>
//           </View>
//         ))}
//       </ScrollView>

//       {/* Pagination dots to indicate the current slide */}
//       <View style={styles.pagination}>
//         {onboardingData.map((_, index) => (
//           <View
//             key={index}
//             style={[
//               styles.paginationDot,
//               index === currentSlide && styles.paginationDotActive,
//             ]}
//           />
//         ))}
//       </View>

//       {/* Buttons for "Skip" and "Next" / "Get Started" */}
//       <View style={styles.buttonsContainer}>
//         {/* "Skip" button (visible on all slides except the last) */}
//         {currentSlide < onboardingData.length - 1 && (
//           <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
//             <Text style={styles.skipButtonText}>Skip</Text>
//           </TouchableOpacity>
//         )}
//         {/* "Next" or "Get Started" button */}
//         <TouchableOpacity
//           style={styles.nextButton}
//           onPress={goToNextSlide}
//         >
//           <Text style={styles.nextButtonText}>
//             {currentSlide === onboardingData.length - 1 ? 'Get Started' : 'Next'}
//           </Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// };

// // Styles for the component
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#f4f4f4', // Light background color
//   },
//   slide: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 20,
//   },
//   image: {
//     width: 200,
//     height: 200,
//     marginBottom: 30,
//   },
//   slideTitle: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     marginBottom: 20,
//     textAlign: 'center',
//     color: '#333', // Darker text color
//   },
//   slideDescription: {
//     fontSize: 16,
//     textAlign: 'center',
//     color: '#555', // Gray text color
//   },
//   pagination: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     marginVertical: 20,
//   },
//   paginationDot: {
//     width: 10,
//     height: 10,
//     borderRadius: 5,
//     backgroundColor: '#ccc', // Inactive dot color
//     marginHorizontal: 5,
//   },
//   paginationDotActive: {
//     backgroundColor: '#007AFF', // Active dot color (iOS blue)
//   },
//   buttonsContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     paddingHorizontal: 20,
//     marginBottom: 30,
//   },
//   skipButton: {
//     paddingVertical: 10,
//     paddingHorizontal: 20,
//   },
//   skipButtonText: {
//     fontSize: 16,
//     color: '#777',
//   },
//   nextButton: {
//     backgroundColor: '#007AFF', // Primary button color
//     paddingVertical: 15,
//     paddingHorizontal: 30,
//     borderRadius: 10,
//   },
//   nextButtonText: {
//     color: 'white',
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
// });

// export default OnboardingScreen;