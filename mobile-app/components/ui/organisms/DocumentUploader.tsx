import React, { useState } from 'react';
import { View, TouchableOpacity, ScrollView, ViewStyle } from 'react-native';
import { Text, Button } from '../atoms';
import { useTheme } from '../../../theme/theme-provider';

export interface UploadedDocument {
  id: string;
  name: string;
  size: number;
  type: string;
  uri: string;
}

export interface DocumentUploaderProps {
  documents: UploadedDocument[];
  onUpload: () => void;
  onRemove: (id: string) => void;
  maxDocuments?: number;
  style?: ViewStyle;
}

export function DocumentUploader({
  documents,
  onUpload,
  onRemove,
  maxDocuments = 5,
  style,
}: DocumentUploaderProps) {
  const { theme } = useTheme();

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  };

  return (
    <View style={[{ width: '100%' }, style]}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: theme.spacing[3] }}>
        <Text variant="h4">Documents</Text>
        <Text variant="caption" color="neutral">
          {documents.length}/{maxDocuments}
        </Text>
      </View>

      {documents.length > 0 && (
        <ScrollView
          style={{
            maxHeight: 200,
            marginBottom: theme.spacing[3],
            borderWidth: 1,
            borderColor: theme.colors.neutral[200],
            borderRadius: theme.borderRadius.base,
            padding: theme.spacing[2],
          }}
        >
          {documents.map((doc) => (
            <View
              key={doc.id}
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingVertical: theme.spacing[2],
                paddingHorizontal: theme.spacing[3],
                backgroundColor: theme.colors.neutral[50],
                borderRadius: theme.borderRadius.sm,
                marginBottom: theme.spacing[2],
              }}
            >
              <View style={{ flex: 1, marginRight: theme.spacing[2] }}>
                <Text variant="body" numberOfLines={1} weight="medium">
                  {doc.name}
                </Text>
                <Text variant="caption" color="neutral">
                  {formatFileSize(doc.size)}
                </Text>
              </View>

              <TouchableOpacity
                onPress={() => onRemove(doc.id)}
                style={{
                  padding: theme.spacing[2],
                }}
              >
                <Text color="error" weight="semibold">
                  Remove
                </Text>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      )}

      <Button
        onPress={onUpload}
        variant="outline"
        disabled={documents.length >= maxDocuments}
        fullWidth
      >
        Upload Document
      </Button>

      {documents.length >= maxDocuments && (
        <Text variant="caption" color="warning" style={{ marginTop: theme.spacing[2] }}>
          Maximum number of documents reached
        </Text>
      )}
    </View>
  );
}
