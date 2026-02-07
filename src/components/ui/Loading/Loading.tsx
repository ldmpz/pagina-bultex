import React from 'react'
import styles from './Loading.module.css'
import { cn } from '@/lib/utils/format'

interface SkeletonProps {
    variant?: 'text' | 'heading' | 'avatar' | 'button' | 'card'
    className?: string
}

/**
 * Componente Skeleton para loading states
 */
export function Skeleton({ variant = 'text', className }: SkeletonProps) {
    return (
        <div
            className={cn(styles.skeleton, styles[variant], className)}
            aria-label="Cargando..."
        />
    )
}

interface SpinnerProps {
    size?: 'small' | 'medium' | 'large'
    className?: string
}

/**
 * Componente Spinner para loading states
 */
export function Spinner({ size = 'medium', className }: SpinnerProps) {
    return (
        <div
            className={cn(
                styles.spinner,
                size === 'small' && styles.spinnerSmall,
                size === 'large' && styles.spinnerLarge,
                className
            )}
            role="status"
            aria-label="Cargando..."
        />
    )
}

interface LoadingProps {
    text?: string
    size?: 'small' | 'medium' | 'large'
}

/**
 * Componente Loading completo con spinner y texto
 */
export function Loading({ text = 'Cargando...', size = 'medium' }: LoadingProps) {
    return (
        <div className={styles.loadingContainer}>
            <Spinner size={size} />
            <p className={styles.loadingText}>{text}</p>
        </div>
    )
}
