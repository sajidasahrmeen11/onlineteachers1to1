import React from 'react';

const TextComponent = ({ text, maxLines }) => {
  return (
    <div className="line-clamp" style={{ WebkitLineClamp: maxLines }}>
      {text}
    </div>
  );
};

export default TextComponent;