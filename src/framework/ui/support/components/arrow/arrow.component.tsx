import React from 'react';
import {
  StyleProp,
  StyleSheet,
  View,
  ViewProps,
  ViewStyle,
} from 'react-native';
import { StyleType } from '@kitten/theme';

export type ArrowProps = ViewProps;
export type ArrowElement = React.ReactElement<ArrowProps>;

export class Arrow extends React.Component<ArrowProps> {

  private getComponentStyle = (source: StyleProp<ViewStyle>): StyleType => {
    const { width, height, backgroundColor } = StyleSheet.flatten(source);

    return {
      container: {
        borderLeftWidth: width as number,
        borderRightWidth: width as number,
        borderBottomWidth: height as number,
        borderBottomColor: backgroundColor,
        borderLeftColor: 'transparent',
        borderRightColor: 'transparent',
        backgroundColor: 'transparent',
      },
    };
  };

  public render(): React.ReactElement<ViewProps> {
    const { style, ...props } = this.props;
    const componentStyle = this.getComponentStyle(style);

    return (
      <View
        {...props}
        style={[style, styles.container, componentStyle.container]}
      />
    );
  }
}

const styles = StyleSheet.create({
  container: {},
});
