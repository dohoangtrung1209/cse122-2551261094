const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/;
const MIN_NAME_LENGTH = 2;
const MIN_PASSWORD_LENGTH = 6;

const signupForm = document.getElementById('signup-form');
const successBox = document.getElementById('form-success');

const fields = {
    fullname: {
        input: document.getElementById('fullname'),
        message: document.getElementById('fullname-message'),
        validate: (value) => {
            const name = value.trim();
            if (name === '') {
                return 'Họ và tên không được để trống';
            }
            if (name.length < MIN_NAME_LENGTH) {
                return `Họ và tên phải có ít nhất ${MIN_NAME_LENGTH} ký tự`;
            }
            return '';
        }
    },
    email: {
        input: document.getElementById('email'),
        message: document.getElementById('email-message'),
        validate: (value) => {
            const email = value.trim();
            if (email === '') {
                return 'Email không được để trống';
            }
            const parts = email.split('@');
            if (parts.length === 1) {
                return 'Email không hợp lệ (thiếu ký hiệu @)';
            }
            if (parts.length > 2) {
                return 'Email không hợp lệ (có nhiều hơn một ký hiệu @)';
            }
            const [localPart, domain] = parts;
            if (localPart === '') {
                return 'Email không hợp lệ (thiếu tên đăng nhập trước @)';
            }
            if (domain === '') {
                return 'Email không hợp lệ (thiếu tên miền)';
            }
            if (!domain.includes('.')) {
                return 'Email không hợp lệ (thiếu dấu chấm trong tên miền)';
            }
            if (!EMAIL_PATTERN.test(email)) {
                return 'Email không hợp lệ (sai định dạng)';
            }
            return '';
        }
    },
    password: {
        input: document.getElementById('password'),
        message: document.getElementById('password-message'),
        validate: (value) => {
            if (value === '') {
                return 'Mật khẩu không được để trống';
            }
            if (value.length < MIN_PASSWORD_LENGTH) {
                return `Mật khẩu phải có ít nhất ${MIN_PASSWORD_LENGTH} ký tự`;
            }
            return '';
        }
    },
    confirm: {
        input: document.getElementById('confirm-password'),
        message: document.getElementById('confirm-message'),
        validate: (value) => {
            if (value === '') {
                return 'Xác nhận mật khẩu không được để trống';
            }
            if (value !== fields.password.input.value) {
                return 'Mật khẩu xác nhận không khớp';
            }
            return '';
        }
    }
};

const showResult = (field, error) => {
    const isValid = error === '';
    field.input.classList.toggle('invalid', !isValid);
    field.input.classList.toggle('valid', isValid);
    field.input.setAttribute('aria-invalid', String(!isValid));
    field.message.classList.toggle('error', !isValid);
    field.message.classList.toggle('success', isValid);
    field.message.textContent = isValid ? '✓ Hợp lệ' : `✗ ${error}`;
};

const validateField = (name) => {
    const field = fields[name];
    const error = field.validate(field.input.value);
    showResult(field, error);
    return error === '';
};

Object.entries(fields).forEach(([name, field]) => {
    field.input.addEventListener('input', () => {
        successBox.hidden = true;
        validateField(name);
        if (name === 'password' && fields.confirm.input.value !== '') {
            validateField('confirm');
        }
    });
});

signupForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const invalidNames = Object.keys(fields).filter((name) => !validateField(name));
    if (invalidNames.length > 0) {
        successBox.hidden = true;
        fields[invalidNames[0]].input.focus();
        return;
    }
    successBox.textContent = `✓ Đăng ký thành công! Chào mừng ${fields.fullname.input.value.trim()}.`;
    successBox.hidden = false;
});
