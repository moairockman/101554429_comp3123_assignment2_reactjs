export default function errorMessage(error) {
    if (!error.response) {
        return 'Cannot connect to the server. Please try again.';
    }

    const { status, data } = error.response;

    if (status === 429) {
        return 'Too many requests. Please wait before trying again.';
    }

    if (status >= 500) {
        return 'A server error occurred. Please try again later.';
    }

    if (Array.isArray(data?.errors)) {
        return data.errors
            .map(item => item.message)
            .join('. ');
    }

    if (data?.message) {
        return data.message;
    }

    switch (status) {
        case 400:
            return 'Please check your information.';
        case 401:
            return 'Invalid credentials or expired session.';
        case 403:
            return 'You do not have permission.';
        case 404:
            return 'The requested record was not found.';
        case 409:
            return 'This record already exists.';
        default:
            return 'Something went wrong.';
    }
}