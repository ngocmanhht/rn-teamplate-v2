import React from 'react';
import { View } from 'react-native';
import AppSvg from '../components/app-svg';
import { AppText } from '../components/app-text';
import { AppSvgKey } from '../const/app-svg';

interface ToastBaseProps {
  text1: string;
  text2?: string;
  bgColor: string;
  icon: AppSvgKey;
}

const ToastBase = ({ bgColor, icon, text1, text2 }: ToastBaseProps) => (
  <View
    style={{
      backgroundColor: bgColor,
      padding: 16,
      borderRadius: 10,
      marginHorizontal: 16,
      flexDirection: 'row',
    }}
  >
    <AppSvg
      name={icon}
      width={24}
      height={24}
      fill="white"
      style={{ marginRight: 12, alignSelf: 'center' }}
    />
    <View style={{ flex: 1, justifyContent: 'center' }}>
      <AppText style={{ color: 'white', fontWeight: 'bold' }}>{text1}</AppText>
      {text2 && <AppText style={{ color: 'white' }}>{text2}</AppText>}
    </View>
  </View>
);

export const toastConfig = {
  success: ({ text1, text2 }: any) => (
    <ToastBase text1={text1} text2={text2} bgColor="#4CAF50" icon="success" />
  ),
  error: ({ text1, text2 }: any) => (
    <ToastBase text1={text1} text2={text2} bgColor="#F44336" icon="error" />
  ),
  info: ({ text1, text2 }: any) => (
    <ToastBase text1={text1} text2={text2} bgColor="#2196F3" icon="infor" />
  ),
  warn: ({ text1, text2 }: any) => (
    <ToastBase text1={text1} text2={text2} bgColor="#FF9800" icon="warning" />
  ),
};
