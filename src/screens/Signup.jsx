import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { IconArrowRight } from '../components/Icons'
import './Signup.css'

// Signup — the pre-onboarding step. Identity goes in here; the income
// model gets built on the next screen. Pre-filled with Maya's details so
// the demo can move fast — clear any field and the Continue button will
// guard against submission.

const INITIAL = {
  fullName: 'Maya Chen',
  email: 'maya@chenstudio.co',
  username: 'maya',
  password: 'hearthdemo',
  age: '32',
  city: 'Chicago, IL',
}

export default function Signup() {
  const [form, setForm] = useState(INITIAL)
  const [showPassword, setShowPassword] = useState(false)
  const navigate = useNavigate()

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  // Prototype validation: every field must be non-empty + simple shape checks.
  const errors = {
    fullName: form.fullName.trim().length < 2 ? 'Tell us your name' : '',
    email:    !/^\S+@\S+\.\S+$/.test(form.email) ? 'Use a valid email' : '',
    username: form.username.trim().length < 3 ? 'At least 3 characters' : '',
    password: form.password.length < 8 ? 'At least 8 characters' : '',
    age:      !form.age || parseInt(form.age, 10) < 18 ? 'Must be 18 or older' : '',
    city:     form.city.trim().length < 2 ? 'Where do you live?' : '',
  }
  const isValid = Object.values(errors).every((e) => e === '')

  const submit = (e) => {
    e.preventDefault()
    if (isValid) navigate('/onboarding/income-type')
  }

  return (
    <div className="onb-frame signup">
      <div className="onb-heading signup__heading">
        <span className="t-eyebrow signup__eyebrow">Create your account</span>
        <h1 className="signup__head">A few quick details, then Hearth is yours.</h1>
        <p className="onb-heading__sub">
          We use this to personalize your plan. Your numbers never leave Hearth.
        </p>
      </div>

      <form className="signup-form" onSubmit={submit} noValidate>
        <Field
          id="fullName"
          label="Full name"
          value={form.fullName}
          onChange={update('fullName')}
          error={errors.fullName}
          full
        />

        <Field
          id="email"
          label="Email"
          type="email"
          value={form.email}
          onChange={update('email')}
          error={errors.email}
          full
        />

        <Field
          id="username"
          label="Username"
          value={form.username}
          onChange={update('username')}
          error={errors.username}
        />

        <Field
          id="age"
          label="Age"
          type="number"
          value={form.age}
          onChange={update('age')}
          error={errors.age}
        />

        <div className={'signup-form__field signup-form__field--full' + (errors.password ? ' signup-form__field--error' : '')}>
          <label className="signup-form__label" htmlFor="password">Password</label>
          <div className="signup-form__pw">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              className="signup-form__input"
              value={form.password}
              onChange={update('password')}
              autoComplete="new-password"
            />
            <button
              type="button"
              className="signup-form__pw-toggle"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
          {errors.password
            ? <span className="signup-form__error">{errors.password}</span>
            : <span className="signup-form__hint">Minimum 8 characters.</span>}
        </div>

        <Field
          id="city"
          label="City"
          value={form.city}
          onChange={update('city')}
          error={errors.city}
          full
        />

        <div className="signup-form__terms">
          By continuing, you agree to Hearth&rsquo;s{' '}
          <a className="signup-form__link">Terms</a> and{' '}
          <a className="signup-form__link">Privacy Policy</a>.
        </div>

        <div className="signup-form__foot">
          <span className="signup-form__login">
            Already have an account?{' '}
            <Link to="/login" className="signup-form__link">Log in</Link>
          </span>
          <button type="submit" className="btn btn-primary signup-form__cta" disabled={!isValid}>
            Continue
            <IconArrowRight />
          </button>
        </div>
      </form>
    </div>
  )
}

// Small inline field component to keep the form body readable. The error
// slot collapses when empty, so the layout doesn't shift on blur.
function Field({ id, label, value, onChange, error, type = 'text', full = false }) {
  const cls =
    'signup-form__field' +
    (full ? ' signup-form__field--full' : '') +
    (error ? ' signup-form__field--error' : '')

  return (
    <div className={cls}>
      <label className="signup-form__label" htmlFor={id}>{label}</label>
      <input
        id={id}
        type={type}
        className="signup-form__input"
        value={value}
        onChange={onChange}
      />
      {error && <span className="signup-form__error">{error}</span>}
    </div>
  )
}
