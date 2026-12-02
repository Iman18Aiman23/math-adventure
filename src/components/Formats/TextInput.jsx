import React, { useRef, useEffect } from 'react';
import Input from '../_shared/Input';
import Button from '../_shared/Button';

const TextInput = ({ question, answer, onChange, onSubmit, disabled, autoFocus }) => {
  const inputRef = useRef(null);

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus, question.id]);

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !disabled) {
      onSubmit?.();
    }
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5rem',
      width: '100%',
      maxWidth: '500px'
    }}>
      <div style={{
        fontSize: '1.8rem',
        fontWeight: 700,
        color: '#2D4059',
        textAlign: 'center'
      }}>
        {question.question}
      </div>

      <div style={{
        display: 'flex',
        gap: '0.5rem',
        width: '100%'
      }}>
        <Input
          ref={inputRef}
          type="number"
          value={answer || ''}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyPress}
          disabled={disabled}
          placeholder="Enter your answer"
          aria-label="Your answer"
        />
        <Button
          variant="success"
          onClick={onSubmit}
          disabled={disabled || !answer}
        >
          Submit
        </Button>
      </div>

      <div style={{
        fontSize: '0.9rem',
        color: '#999',
        textAlign: 'center'
      }}>
        Type your answer and press Enter or click Submit
      </div>
    </div>
  );
};

export default TextInput;
