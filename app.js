const { useState, useEffect } = React;

// Reemplaza esto con tu Client ID de Google Cloud Console
const GOOGLE_CLIENT_ID = '957318426574-saa1dpr1kjrqfuodeovpf4im6pcon79i.apps.googleusercontent.com';

function App() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [googleLoaded, setGoogleLoaded] = useState(false);

    useEffect(() => {
        // Esperar a que el script de Google se cargue
        const checkGoogleLoaded = setInterval(() => {
            if (window.google && window.google.accounts) {
                clearInterval(checkGoogleLoaded);
                setGoogleLoaded(true);
                setLoading(false);
            }
        }, 100);

        // Timeout de seguridad
        setTimeout(() => {
            clearInterval(checkGoogleLoaded);
            setLoading(false);
        }, 5000);

        return () => clearInterval(checkGoogleLoaded);
    }, []);

    useEffect(() => {
        if (googleLoaded && window.google) {
            try {
                window.google.accounts.id.initialize({
                    client_id: GOOGLE_CLIENT_ID,
                    callback: handleCredentialResponse,
                    auto_select: false,
                    cancel_on_tap_outside: true
                });

                // Esperar un momento para que el DOM esté listo
                setTimeout(() => {
                    const buttonDiv = document.getElementById('googleSignInButton');
                    if (buttonDiv) {
                        window.google.accounts.id.renderButton(
                            buttonDiv,
                            { 
                                theme: 'outline', 
                                size: 'large',
                                text: 'signin_with',
                                locale: 'es',
                                width: 250
                            }
                        );
                    }
                }, 100);
            } catch (error) {
                console.error('Error inicializando Google Sign-In:', error);
            }
        }
    }, [googleLoaded]);

    const handleCredentialResponse = (response) => {
        // Decodificar el JWT token
        const userObject = parseJwt(response.credential);
        setUser(userObject);
        console.log('Usuario autenticado:', userObject);
    };

    const parseJwt = (token) => {
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(atob(base64).split('').map(c => {
            return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        }).join(''));
        return JSON.parse(jsonPayload);
    };

    const handleSignOut = () => {
        window.google.accounts.id.disableAutoSelect();
        setUser(null);
    };

    if (loading) {
        return React.createElement('div', { className: 'container' },
            React.createElement('div', { className: 'login-card' },
                React.createElement('p', null, 'Cargando Google Sign-In...')
            )
        );
    }

    if (!googleLoaded) {
        return React.createElement('div', { className: 'container' },
            React.createElement('div', { className: 'login-card' },
                React.createElement('h1', null, 'Error'),
                React.createElement('p', null, 'No se pudo cargar Google Sign-In. Verifica tu conexión a internet.')
            )
        );
    }

    if (user) {
        return React.createElement('div', { className: 'container' },
            React.createElement('div', { className: 'profile-card' },
                React.createElement('img', { 
                    src: user.picture, 
                    alt: 'Profile',
                    className: 'profile-image'
                }),
                React.createElement('h2', null, `¡Hola, ${user.name}!`),
                React.createElement('p', { className: 'email' }, user.email),
                React.createElement('button', { 
                    onClick: handleSignOut,
                    className: 'sign-out-button'
                }, 'Cerrar Sesión')
            )
        );
    }

    return React.createElement('div', { className: 'container' },
        React.createElement('div', { className: 'login-card' },
            React.createElement('h1', null, 'Iniciar Sesión'),
            React.createElement('p', null, 'Usa tu cuenta de Google para continuar'),
            React.createElement('div', { 
                id: 'googleSignInButton',
                className: 'google-button'
            })
        )
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(React.createElement(App));
