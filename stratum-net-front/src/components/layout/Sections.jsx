

export default function SectionsPage({ id, className = "", children}){
    return (
        <>
            <section id={id} className={className || undefined}>
                <div className="container-section">
                    {children}
                </div>
            </section>
        </>
    )
}