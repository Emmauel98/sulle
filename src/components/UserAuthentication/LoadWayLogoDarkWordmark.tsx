import { View, Text, Image } from 'react-native'
import React from 'react'
import images from '@src/constants/images';

const LoadWayLogoDarkWordmark = () => {
  return (
    <View>
      <View className=" p-5">
          <Image source={images.onboarding.logo} style={{ width: 90, height: 90, resizeMode: 'contain', alignSelf: "flex-start", borderRadius: "100%" }} />
        </View>
    </View>
  )
}

export default LoadWayLogoDarkWordmark;