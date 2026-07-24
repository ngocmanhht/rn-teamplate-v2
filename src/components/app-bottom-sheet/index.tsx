import React, { forwardRef, useCallback } from 'react';
import { Dimensions, StyleSheet, TouchableOpacity, View } from 'react-native';
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetView,
  BottomSheetModal,
} from '@gorhom/bottom-sheet';
import { X } from 'lucide-react-native';
import { AppText } from '../app-text';
import { appColors } from '../../const/app-colors';

interface AppBottomSheetProps {
  title: string;
  snapPoints?: (string | number)[];
  children: React.ReactNode;
  onClose?: () => void;
}

export const AppBottomSheet = forwardRef<BottomSheet, AppBottomSheetProps>(
  ({ title, snapPoints = ['50%', '85%'], children, onClose }, ref) => {
    const handleClose = () => {
      (ref as any)?.current?.close();
      onClose?.();
    };

    const renderBackdrop = useCallback(
      (props: any) => (
        <BottomSheetBackdrop
          {...props}
          disappearsOnIndex={-1}
          appearsOnIndex={0}
          opacity={0.5}
        />
      ),
      []
    );

    return (
      <BottomSheet
        ref={ref}
        index={-1}
        snapPoints={snapPoints}
        enablePanDownToClose={true}
        backdropComponent={renderBackdrop}
        backgroundStyle={styles.sheetBackground}
        handleIndicatorStyle={styles.sheetHandle}
      >
        <BottomSheetView style={styles.contentView}>
          {/* Header */}
          <View style={styles.header}>
            <AppText style={styles.headerTitle}>{title}</AppText>
            <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
              <X size={20} color={appColors.textSecondary} />
            </TouchableOpacity>
          </View>

          {/* Dynamic Content */}
          <View style={styles.body}>{children}</View>
        </BottomSheetView>
      </BottomSheet>
    );
  }
);

export const AppBottomSheetModal = forwardRef<
  BottomSheetModal,
  AppBottomSheetProps
>(({ title, snapPoints = ['50%', '85%'], children, onClose }, ref) => {
  const handleClose = () => {
    (ref as any)?.current?.dismiss();
    onClose?.();
  };

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        opacity={0.5}
      />
    ),
    []
  );

  return (
    <BottomSheetModal
      ref={ref}
      snapPoints={snapPoints}
      enablePanDownToClose={true}
      backdropComponent={renderBackdrop}
      backgroundStyle={styles.sheetBackground}
      handleIndicatorStyle={styles.sheetHandle}
    >
      <BottomSheetView
        style={[
          styles.contentView,
          { maxHeight: Dimensions.get('window').height * 0.85 },
        ]}
      >
        {/* Header */}
        <View style={styles.header}>
          <AppText style={styles.headerTitle}>{title}</AppText>
          <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
            <X size={20} color={appColors.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Dynamic Content */}
        <View style={styles.body}>{children}</View>
      </BottomSheetView>
    </BottomSheetModal>
  );
});

const styles = StyleSheet.create({
  sheetBackground: {
    backgroundColor: appColors.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 8,
  },
  sheetHandle: {
    backgroundColor: appColors.primary,
    width: 40,
    height: 5,
    borderRadius: 3,
  },
  contentView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: appColors.border,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: appColors.primary,
  },
  closeButton: {
    padding: 4,
  },
  body: {
    flex: 1,
    padding: 16,
  },
});

export default AppBottomSheet;
