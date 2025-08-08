
export function Card({ className = '', children }) { return <div className={`card ${className}`}>{children}</div> }
export function CardHeader({ children }) { return <div className="mb-2">{children}</div> }
export function CardTitle({ className = '', children }) { return <h3 className={`font-semibold ${className}`}>{children}</h3> }
export function CardContent({ className = '', children }) { return <div className={className}>{children}</div> }
