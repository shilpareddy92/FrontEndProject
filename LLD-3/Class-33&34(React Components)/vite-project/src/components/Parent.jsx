import React from 'react'
import TestCounter from './testCounter';

function Parent() {
  return <div>
    <TestCounter index={1} value={2} />
    <TestCounter index={2} value={3} />
    <TestCounter index={3} value={4} />
    </div>;
}

export default Parent