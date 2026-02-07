import React, { forwardRef } from 'react'
import styles from './Input.module.css'
import { cn } from '@/lib/utils/format'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string
    error?: string
    helperText?: string
}

/**
 * Componente Input con etiqueta, errores y texto de ayuda
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ label, error, helperText, required, className, id, ...props }, ref) => {
        const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`

        return (
            <div className={styles.inputGroup}>
                {label && (
                    <label htmlFor={inputId} className={styles.label}>
                        {label}
                        {required && <span className={styles.required}>*</span>}
                    </label>
                )}
                <input
                    ref={ref}
                    id={inputId}
                    className={cn(styles.input, error && styles.error, className)}
                    required={required}
                    {...props}
                />
                {error && <span className={styles.errorMessage}>{error}</span>}
                {helperText && !error && (
                    <span className={styles.helperText}>{helperText}</span>
                )}
            </div>
        )
    }
)

Input.displayName = 'Input'

interface TextareaProps
    extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string
    error?: string
    helperText?: string
}

/**
 * Componente Textarea con etiqueta, errores y texto de ayuda
 */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
    ({ label, error, helperText, required, className, id, ...props }, ref) => {
        const textareaId = id || `textarea-${Math.random().toString(36).substr(2, 9)}`

        return (
            <div className={styles.inputGroup}>
                {label && (
                    <label htmlFor={textareaId} className={styles.label}>
                        {label}
                        {required && <span className={styles.required}>*</span>}
                    </label>
                )}
                <textarea
                    ref={ref}
                    id={textareaId}
                    className={cn(styles.textarea, error && styles.error, className)}
                    required={required}
                    {...props}
                />
                {error && <span className={styles.errorMessage}>{error}</span>}
                {helperText && !error && (
                    <span className={styles.helperText}>{helperText}</span>
                )}
            </div>
        )
    }
)

Textarea.displayName = 'Textarea'
