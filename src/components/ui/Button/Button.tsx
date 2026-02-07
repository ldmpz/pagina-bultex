import React from 'react'
import styles from './Button.module.css'
import { cn } from '@/lib/utils/format'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
    size?: 'small' | 'medium' | 'large'
    fullWidth?: boolean
    loading?: boolean
    children: React.ReactNode
}

/**
 * Componente Button reutilizable
 * Soporta múltiples variantes, tamaños y estados de carga
 */
export default function Button({
    variant = 'primary',
    size = 'medium',
    fullWidth = false,
    loading = false,
    disabled,
    className,
    children,
    ...props
}: ButtonProps) {
    return (
        <button
            className={cn(
                styles.button,
                styles[variant],
                styles[size],
                fullWidth && styles.fullWidth,
                loading && styles.loading,
                className
            )}
            disabled={disabled || loading}
            {...props}
        >
            {children}
        </button>
    )
}
