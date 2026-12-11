/**
 * Copyright 2022 Design Barn Inc.
 */

import * as React from 'react';

export class PlayerErrorBoundary extends React.Component {
  state = {
    hasError: false,
  };

  static getDerivedStateFromError(error: unknown) {
    return {
      hasError: true,
    };
  }

  render() {
    return this.state.hasError ? <div>There was an error...</div> : this.props.children;
  }
}
