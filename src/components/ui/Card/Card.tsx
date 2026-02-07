import React from 'react'
import styles from './Card.module.css'
import { cn } from '@/lib/utils/format'

interface CardProps {
    children: React.ReactNode
    className?: string
    variant?: 'default' | 'bordered' | 'flat'
}

/**
 * Componente Card - Contenedor con estilos
 */
export function Card({ children, className, variant = 'default' }: CardProps) {
    return (
        <div
            className={cn(
                styles.card,
                variant === 'bordered' && styles.bordered,
                variant === 'flat' && styles.flat,
                className
            )}
        >
            {children}
        </div>
    )
}

interface CardHeaderProps {
    children: React.ReactNode
    className?: string
}

export function CardHeader({ children, className }: CardHeaderProps) {
    return <div className={cn(styles.cardHeader, className)}>{children}</div>
}

interface CardTitleProps {
    children: React.ReactNode
    className?: string
}

export function CardTitle({ children, className }: CardTitleProps) {
    return <h3 className={cn(styles.cardTitle, className)}>{children}</h3>
}

interface CardDescriptionProps {
    children: React.ReactNode
    className?: string
}

export function CardDescription({ children, className }: CardDescriptionProps) {
    return <p className={cn(styles.cardDescription, className)}>{children}</p>
}

interface CardContentProps {
    children: React.ReactNode
    className?: string
}

export function CardContent({ children, className }: CardContentProps) {
    return <div className={cn(styles.cardContent, className)}>{children}</div>
}

interface CardFooterProps {
    children: React.ReactNode
    className?: string
}

export function CardFooter({ children, className }: CardFooterProps) {
    return <div className={cn(styles.cardFooter, className)}>{children}</div>
}
