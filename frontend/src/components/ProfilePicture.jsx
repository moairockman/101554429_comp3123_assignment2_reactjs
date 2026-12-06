import { useState } from 'react';

export default function ProfilePicture({
                                           picture,
                                           name = 'Employee',
                                           size = 48
                                       }) {
    const [failed, setFailed] = useState(false);

    const style = {
        width: size,
        height: size,
        objectFit: 'cover',
        borderRadius: '50%'
    };

    if (!picture || failed) {
        return (
            <div
                className="bg-primary-subtle text-primary d-inline-flex align-items-center justify-content-center"
                style={style}
                aria-label={`${name} placeholder`}
            >
                <i
                    className="bi bi-person-fill"
                    style={{ fontSize: size / 2 }}
                />
            </div>
        );
    }

    return (
        <img
            src={`${import.meta.env.VITE_API_URL}${picture}`}
            alt={`${name} profile`}
            style={style}
            onError={() => setFailed(true)}
        />
    );
}