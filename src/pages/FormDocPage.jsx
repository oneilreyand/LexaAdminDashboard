import React, { useState } from 'react'
import Button from '../components/atoms/Button'
import Input from '../components/atoms/Input'
import Label from '../components/atoms/Label'
import Checkbox from '../components/atoms/Checkbox'
import Card from '../components/atoms/Card'
import Alert from '../components/atoms/Alert'
import useSnackbar from '../hooks/useSnackbar'

function FormDocPage() {
  const { showSuccess, showError } = useSnackbar()

  // Single Form Demo State
  const [singleFormData, setSingleFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [singleFormErrors, setSingleFormErrors] = useState({})

  // Multi-Form Demo State
  const [multiFormData, setMultiFormData] = useState({
    personal: {
      firstName: '',
      lastName: '',
      email: ''
    },
    account: {
      username: '',
      password: '',
      confirmPassword: ''
    },
    preferences: {
      newsletter: false,
      notifications: true,
      theme: 'light'
    }
  })
  const [multiFormErrors, setMultiFormErrors] = useState({})
  const [activeTab, setActiveTab] = useState('personal')

  // Validation Form Demo State
  const [validationFormData, setValidationFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false
  })
  const [validationFormErrors, setValidationFormErrors] = useState({})

  // Single Form Handlers
  const handleSingleFormChange = (field, value) => {
    setSingleFormData(prev => ({ ...prev, [field]: value }))
    if (singleFormErrors[field]) {
      setSingleFormErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const handleSingleFormSubmit = (e) => {
    e.preventDefault()
    const errors = {}
    if (!singleFormData.name.trim()) errors.name = 'Name is required'
    if (!singleFormData.email.trim()) errors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(singleFormData.email)) errors.email = 'Email is invalid'
    if (!singleFormData.message.trim()) errors.message = 'Message is required'

    if (Object.keys(errors).length === 0) {
      showSuccess('Message sent successfully!')
      setSingleFormData({ name: '', email: '', message: '' })
    } else {
      setSingleFormErrors(errors)
      showError('Please fix the errors below')
    }
  }

  // Multi-Form Handlers
  const handleMultiFormChange = (section, field, value) => {
    setMultiFormData(prev => ({
      ...prev,
      [section]: { ...prev[section], [field]: value }
    }))
    if (multiFormErrors[`${section}.${field}`]) {
      setMultiFormErrors(prev => ({ ...prev, [`${section}.${field}`]: '' }))
    }
  }

  const handleMultiFormSubmit = (e) => {
    e.preventDefault()
    const errors = {}

    // Personal validation
    if (!multiFormData.personal.firstName.trim()) errors['personal.firstName'] = 'First name is required'
    if (!multiFormData.personal.lastName.trim()) errors['personal.lastName'] = 'Last name is required'
    if (!multiFormData.personal.email.trim()) errors['personal.email'] = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(multiFormData.personal.email)) errors['personal.email'] = 'Email is invalid'

    // Account validation
    if (!multiFormData.account.username.trim()) errors['account.username'] = 'Username is required'
    if (!multiFormData.account.password.trim()) errors['account.password'] = 'Password is required'
    else if (multiFormData.account.password.length < 8) errors['account.password'] = 'Password must be at least 8 characters'
    if (multiFormData.account.password !== multiFormData.account.confirmPassword) {
      errors['account.confirmPassword'] = 'Passwords do not match'
    }

    if (Object.keys(errors).length === 0) {
      showSuccess('Account created successfully!')
      setMultiFormData({
        personal: { firstName: '', lastName: '', email: '' },
        account: { username: '', password: '', confirmPassword: '' },
        preferences: { newsletter: false, notifications: true, theme: 'light' }
      })
      setActiveTab('personal')
    } else {
      setMultiFormErrors(errors)
      showError('Please fix the errors below')
    }
  }

  // Validation Form Handlers
  const handleValidationFormChange = (field, value) => {
    setValidationFormData(prev => ({ ...prev, [field]: value }))
    if (validationFormErrors[field]) {
      setValidationFormErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const handleValidationFormSubmit = (e) => {
    e.preventDefault()
    const errors = {}

    if (!validationFormData.username.trim()) errors.username = 'Username is required'
    else if (validationFormData.username.length < 3) errors.username = 'Username must be at least 3 characters'

    if (!validationFormData.email.trim()) errors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(validationFormData.email)) errors.email = 'Email format is invalid'

    if (!validationFormData.password.trim()) errors.password = 'Password is required'
    else if (validationFormData.password.length < 8) errors.password = 'Password must be at least 8 characters'
    else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(validationFormData.password)) {
      errors.password = 'Password must contain uppercase, lowercase, and number'
    }

    if (validationFormData.password !== validationFormData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match'
    }

    if (!validationFormData.agreeToTerms) errors.agreeToTerms = 'You must agree to terms'

    if (Object.keys(errors).length === 0) {
      showSuccess('Registration successful!')
      setValidationFormData({
        username: '', email: '', password: '', confirmPassword: '', agreeToTerms: false
      })
    } else {
      setValidationFormErrors(errors)
    }
  }

  // Code snippets
  const importSnippet = `import React, { useState } from 'react'
import Button from '../components/atoms/Button'
import Input from '../components/atoms/Input'
import Label from '../components/atoms/Label'
import Checkbox from '../components/atoms/Checkbox'
import Card from '../components/atoms/Card'
import Alert from '../components/atoms/Alert'`

  const singleFormSnippet = `const [formData, setFormData] = useState({
  name: '',
  email: '',
  message: ''
})

const handleSubmit = (e) => {
  e.preventDefault()
  // Handle form submission
}

return (
  <form onSubmit={handleSubmit}>
    <div>
      <Label htmlFor="name">Name</Label>
      <Input
        id="name"
        value={formData.name}
        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
        placeholder="Enter your name"
      />
    </div>
    <Button type="submit">Submit</Button>
  </form>
)`

  const validationSnippet = `const [errors, setErrors] = useState({})

const validateForm = () => {
  const newErrors = {}
  if (!formData.email.trim()) newErrors.email = 'Email is required'
  else if (!/\\S+@\\S+\\.\\S+/.test(formData.email)) newErrors.email = 'Email is invalid'
  // Add more validations...
  setErrors(newErrors)
  return Object.keys(newErrors).length === 0
}

const handleSubmit = (e) => {
  e.preventDefault()
  if (validateForm()) {
    // Submit form
  }
}

return (
  <div>
    <Input
      value={formData.email}
      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
      error={!!errors.email}
    />
    {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
  </div>
)`

  const multiFormSnippet = `const [formData, setFormData] = useState({
  personal: { firstName: '', lastName: '' },
  account: { username: '', password: '' }
})
const [activeTab, setActiveTab] = useState('personal')

return (
  <div>
    <div className="flex mb-4">
      <button
        className={\`px-4 py-2 \${activeTab === 'personal' ? 'bg-blue-500 text-white' : 'bg-gray-200'}\`}
        onClick={() => setActiveTab('personal')}
      >
        Personal
      </button>
      <button
        className={\`px-4 py-2 \${activeTab === 'account' ? 'bg-blue-500 text-white' : 'bg-gray-200'}\`}
        onClick={() => setActiveTab('account')}
      >
        Account
      </button>
    </div>

    {activeTab === 'personal' && (
      <div>
        <Input
          value={formData.personal.firstName}
          onChange={(e) => handleChange('personal', 'firstName', e.target.value)}
          placeholder="First Name"
        />
      </div>
    )}
  </div>
)`

  return (
    <div className="h-full">
      <div className="space-y-8 p-6 max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-4">
            Form Documentation
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Comprehensive form components with validation, multi-step flows, and atomic design patterns
          </p>
        </div>

        {/* Quick Demo */}
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-blue-800 dark:text-blue-300 mb-4">
            Quick Demo
          </h2>
          <div className="space-y-8">
            {/* Single Form Demo */}
            <div>
              <h3 className="text-lg font-medium text-blue-800 dark:text-blue-300 mb-4">Single Form</h3>
              <Card className="p-6 max-w-md">
                <form onSubmit={handleSingleFormSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="demo-name">Name</Label>
                    <Input
                      id="demo-name"
                      value={singleFormData.name}
                      onChange={(e) => handleSingleFormChange('name', e.target.value)}
                      placeholder="Enter your name"
                      error={!!singleFormErrors.name}
                    />
                    {singleFormErrors.name && <p className="text-red-500 text-sm mt-1">{singleFormErrors.name}</p>}
                  </div>

                  <div>
                    <Label htmlFor="demo-email">Email</Label>
                    <Input
                      id="demo-email"
                      type="email"
                      value={singleFormData.email}
                      onChange={(e) => handleSingleFormChange('email', e.target.value)}
                      placeholder="Enter your email"
                      error={!!singleFormErrors.email}
                    />
                    {singleFormErrors.email && <p className="text-red-500 text-sm mt-1">{singleFormErrors.email}</p>}
                  </div>

                  <div>
                    <Label htmlFor="demo-message">Message</Label>
                    <textarea
                      id="demo-message"
                      value={singleFormData.message}
                      onChange={(e) => handleSingleFormChange('message', e.target.value)}
                      placeholder="Enter your message"
                      className={`w-full bg-transparent outline-none text-sm border border-gray-300 focus:border-blue-400 placeholder-gray-500 dark:placeholder-gray-400 rounded px-3 py-2 transition-colors resize-none ${singleFormErrors.message ? 'border-red-500 focus:border-red-500' : ''}`}
                      rows="3"
                    />
                    {singleFormErrors.message && <p className="text-red-500 text-sm mt-1">{singleFormErrors.message}</p>}
                  </div>

                  <Button type="submit" className="w-full">Send Message</Button>
                </form>
              </Card>
            </div>

            {/* Multi-Form Demo */}
            <div>
              <h3 className="text-lg font-medium text-blue-800 dark:text-blue-300 mb-4">Multi-Step Form</h3>
              <Card className="p-6 max-w-2xl">
                <div className="flex mb-6 border-b">
                  {['personal', 'account', 'preferences'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-4 py-2 capitalize ${activeTab === tab ? 'border-b-2 border-blue-500 text-blue-600 dark:text-blue-400' : 'text-gray-500'}`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                <form onSubmit={handleMultiFormSubmit} className="space-y-4">
                  {activeTab === 'personal' && (
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="multi-firstName">First Name</Label>
                        <Input
                          id="multi-firstName"
                          value={multiFormData.personal.firstName}
                          onChange={(e) => handleMultiFormChange('personal', 'firstName', e.target.value)}
                          placeholder="John"
                          error={!!multiFormErrors['personal.firstName']}
                        />
                        {multiFormErrors['personal.firstName'] && <p className="text-red-500 text-sm mt-1">{multiFormErrors['personal.firstName']}</p>}
                      </div>
                      <div>
                        <Label htmlFor="multi-lastName">Last Name</Label>
                        <Input
                          id="multi-lastName"
                          value={multiFormData.personal.lastName}
                          onChange={(e) => handleMultiFormChange('personal', 'lastName', e.target.value)}
                          placeholder="Doe"
                          error={!!multiFormErrors['personal.lastName']}
                        />
                        {multiFormErrors['personal.lastName'] && <p className="text-red-500 text-sm mt-1">{multiFormErrors['personal.lastName']}</p>}
                      </div>
                      <div className="col-span-2">
                        <Label htmlFor="multi-email">Email</Label>
                        <Input
                          id="multi-email"
                          type="email"
                          value={multiFormData.personal.email}
                          onChange={(e) => handleMultiFormChange('personal', 'email', e.target.value)}
                          placeholder="john.doe@example.com"
                          error={!!multiFormErrors['personal.email']}
                        />
                        {multiFormErrors['personal.email'] && <p className="text-red-500 text-sm mt-1">{multiFormErrors['personal.email']}</p>}
                      </div>
                    </div>
                  )}

                  {activeTab === 'account' && (
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="multi-username">Username</Label>
                        <Input
                          id="multi-username"
                          value={multiFormData.account.username}
                          onChange={(e) => handleMultiFormChange('account', 'username', e.target.value)}
                          placeholder="johndoe"
                          error={!!multiFormErrors['account.username']}
                        />
                        {multiFormErrors['account.username'] && <p className="text-red-500 text-sm mt-1">{multiFormErrors['account.username']}</p>}
                      </div>
                      <div>
                        <Label htmlFor="multi-password">Password</Label>
                        <Input
                          id="multi-password"
                          type="password"
                          value={multiFormData.account.password}
                          onChange={(e) => handleMultiFormChange('account', 'password', e.target.value)}
                          placeholder="••••••••"
                          error={!!multiFormErrors['account.password']}
                        />
                        {multiFormErrors['account.password'] && <p className="text-red-500 text-sm mt-1">{multiFormErrors['account.password']}</p>}
                      </div>
                      <div>
                        <Label htmlFor="multi-confirmPassword">Confirm Password</Label>
                        <Input
                          id="multi-confirmPassword"
                          type="password"
                          value={multiFormData.account.confirmPassword}
                          onChange={(e) => handleMultiFormChange('account', 'confirmPassword', e.target.value)}
                          placeholder="••••••••"
                          error={!!multiFormErrors['account.confirmPassword']}
                        />
                        {multiFormErrors['account.confirmPassword'] && <p className="text-red-500 text-sm mt-1">{multiFormErrors['account.confirmPassword']}</p>}
                      </div>
                    </div>
                  )}

                  {activeTab === 'preferences' && (
                    <div className="space-y-4">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="multi-newsletter"
                          checked={multiFormData.preferences.newsletter}
                          onChange={(e) => handleMultiFormChange('preferences', 'newsletter', e.target.checked)}
                        />
                        <Label htmlFor="multi-newsletter" className="text-sm font-normal">Subscribe to newsletter</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="multi-notifications"
                          checked={multiFormData.preferences.notifications}
                          onChange={(e) => handleMultiFormChange('preferences', 'notifications', e.target.checked)}
                        />
                        <Label htmlFor="multi-notifications" className="text-sm font-normal">Enable notifications</Label>
                      </div>
                      <div>
                        <Label htmlFor="multi-theme">Theme</Label>
                        <select
                          id="multi-theme"
                          value={multiFormData.preferences.theme}
                          onChange={(e) => handleMultiFormChange('preferences', 'theme', e.target.value)}
                          className="w-full bg-transparent outline-none text-sm border border-gray-300 focus:border-blue-400 rounded px-3 py-2 transition-colors"
                        >
                          <option value="light">Light</option>
                          <option value="dark">Dark</option>
                          <option value="auto">Auto</option>
                        </select>
                      </div>
                    </div>
                  )}

                  <div className="flex justify-between pt-4">
                    <Button
                      type="button"
                      variant="secondary"
                      styleType="outline"
                      onClick={() => {
                        const tabs = ['personal', 'account', 'preferences']
                        const currentIndex = tabs.indexOf(activeTab)
                        if (currentIndex > 0) setActiveTab(tabs[currentIndex - 1])
                      }}
                      disabled={activeTab === 'personal'}
                    >
                      Previous
                    </Button>
                    {activeTab === 'preferences' ? (
                      <Button type="submit">Create Account</Button>
                    ) : (
                      <Button
                        type="button"
                        onClick={() => {
                          const tabs = ['personal', 'account', 'preferences']
                          const currentIndex = tabs.indexOf(activeTab)
                          if (currentIndex < tabs.length - 1) setActiveTab(tabs[currentIndex + 1])
                        }}
                      >
                        Next
                      </Button>
                    )}
                  </div>
                </form>
              </Card>
            </div>

            {/* Validation Demo */}
            <div>
              <h3 className="text-lg font-medium text-blue-800 dark:text-blue-300 mb-4">Form Validation</h3>
              <Card className="p-6 max-w-md">
                <form onSubmit={handleValidationFormSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="val-username">Username</Label>
                    <Input
                      id="val-username"
                      value={validationFormData.username}
                      onChange={(e) => handleValidationFormChange('username', e.target.value)}
                      placeholder="Enter username (min 3 chars)"
                      error={!!validationFormErrors.username}
                    />
                    {validationFormErrors.username && <p className="text-red-500 text-sm mt-1">{validationFormErrors.username}</p>}
                  </div>

                  <div>
                    <Label htmlFor="val-email">Email</Label>
                    <Input
                      id="val-email"
                      type="email"
                      value={validationFormData.email}
                      onChange={(e) => handleValidationFormChange('email', e.target.value)}
                      placeholder="Enter valid email"
                      error={!!validationFormErrors.email}
                    />
                    {validationFormErrors.email && <p className="text-red-500 text-sm mt-1">{validationFormErrors.email}</p>}
                  </div>

                  <div>
                    <Label htmlFor="val-password">Password</Label>
                    <Input
                      id="val-password"
                      type="password"
                      value={validationFormData.password}
                      onChange={(e) => handleValidationFormChange('password', e.target.value)}
                      placeholder="Upper, lower, number required"
                      error={!!validationFormErrors.password}
                    />
                    {validationFormErrors.password && <p className="text-red-500 text-sm mt-1">{validationFormErrors.password}</p>}
                  </div>

                  <div>
                    <Label htmlFor="val-confirmPassword">Confirm Password</Label>
                    <Input
                      id="val-confirmPassword"
                      type="password"
                      value={validationFormData.confirmPassword}
                      onChange={(e) => handleValidationFormChange('confirmPassword', e.target.value)}
                      placeholder="Re-enter password"
                      error={!!validationFormErrors.confirmPassword}
                    />
                    {validationFormErrors.confirmPassword && <p className="text-red-500 text-sm mt-1">{validationFormErrors.confirmPassword}</p>}
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="val-agreeToTerms"
                      checked={validationFormData.agreeToTerms}
                      onChange={(e) => handleValidationFormChange('agreeToTerms', e.target.checked)}
                    />
                    <Label htmlFor="val-agreeToTerms" className="text-sm font-normal">I agree to terms and conditions</Label>
                  </div>
                  {validationFormErrors.agreeToTerms && <p className="text-red-500 text-sm">{validationFormErrors.agreeToTerms}</p>}

                  <Button type="submit" className="w-full">Register</Button>
                </form>
              </Card>
            </div>
          </div>
        </div>

        {/* Form Types Overview */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-6">
            Form Types
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Single Form */}
            <div className="border border-blue-200 dark:border-blue-800 rounded-lg p-4 bg-blue-50 dark:bg-blue-900/20">
              <h3 className="font-medium text-blue-800 dark:text-blue-300 mb-2">Single Form</h3>
              <p className="text-sm text-blue-700 dark:text-blue-400 mb-3">
                Simple forms for basic data collection like contact forms or login
              </p>
              <ul className="text-xs text-blue-600 dark:text-blue-500 space-y-1">
                <li>• Basic validation</li>
                <li>• Single submit action</li>
                <li>• Minimal state management</li>
              </ul>
            </div>

            {/* Multi-Step Form */}
            <div className="border border-green-200 dark:border-green-800 rounded-lg p-4 bg-green-50 dark:bg-green-900/20">
              <h3 className="font-medium text-green-800 dark:text-green-300 mb-2">Multi-Step Form</h3>
              <p className="text-sm text-green-700 dark:text-green-400 mb-3">
                Complex forms divided into steps for better user experience
              </p>
              <ul className="text-xs text-green-600 dark:text-green-500 space-y-1">
                <li>• Tab/step navigation</li>
                <li>• Progressive disclosure</li>
                <li>• Sectioned validation</li>
              </ul>
            </div>

            {/* Validation Form */}
            <div className="border border-purple-200 dark:border-purple-800 rounded-lg p-4 bg-purple-50 dark:bg-purple-900/20">
              <h3 className="font-medium text-purple-800 dark:text-purple-300 mb-2">Advanced Validation</h3>
              <p className="text-sm text-purple-700 dark:text-purple-400 mb-3">
                Forms with comprehensive validation rules and error handling
              </p>
              <ul className="text-xs text-purple-600 dark:text-purple-500 space-y-1">
                <li>• Real-time validation</li>
                <li>• Complex rules</li>
                <li>• Error state management</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Usage Documentation */}
        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
            Cara Penggunaan
          </h2>

          <div className="space-y-6">
            {/* Basic Setup */}
            <div>
              <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-3">
                1. Import Components
              </h3>
              <pre className="bg-gray-100 dark:bg-gray-700 rounded p-4 text-sm overflow-x-auto">
                <code>{importSnippet}</code>
              </pre>
            </div>

            {/* Single Form */}
            <div>
              <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-3">
                2. Single Form
              </h3>
              <pre className="bg-gray-100 dark:bg-gray-700 rounded p-4 text-sm overflow-x-auto">
                <code>{singleFormSnippet}</code>
              </pre>
            </div>

            {/* Multi-Step Form */}
            <div>
              <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-3">
                3. Multi-Step Form
              </h3>
              <pre className="bg-gray-100 dark:bg-gray-700 rounded p-4 text-sm overflow-x-auto">
                <code>{multiFormSnippet}</code>
              </pre>
            </div>

            {/* Validation */}
            <div>
              <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-3">
                4. Form Validation
              </h3>
              <pre className="bg-gray-100 dark:bg-gray-700 rounded p-4 text-sm overflow-x-auto">
                <code>{validationSnippet}</code>
              </pre>
            </div>
          </div>
        </div>

        {/* API Reference */}
        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
            API Reference
          </h2>

          <div className="space-y-6">
            {/* Input Component */}
            <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
              <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-2">
                Input Component
              </h3>
              <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li><code>type</code> (string) - Input type: 'text', 'email', 'password', etc. (default: 'text')</li>
                <li><code>placeholder</code> (string) - Placeholder text</li>
                <li><code>value</code> (string) - Controlled value</li>
                <li><code>onChange</code> (function) - Change handler</li>
                <li><code>error</code> (boolean) - Error state (default: false)</li>
                <li><code>className</code> (string) - Additional CSS classes</li>
                <li><code>...props</code> - Other HTML input props</li>
              </ul>
            </div>

            {/* Label Component */}
            <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
              <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-2">
                Label Component
              </h3>
              <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li><code>htmlFor</code> (string) - Associated input id</li>
                <li><code>children</code> (node) - Label content</li>
                <li><code>className</code> (string) - Additional CSS classes</li>
              </ul>
            </div>

            {/* Checkbox Component */}
            <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
              <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-2">
                Checkbox Component
              </h3>
              <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li><code>checked</code> (boolean) - Checked state</li>
                <li><code>onChange</code> (function) - Change handler</li>
                <li><code>disabled</code> (boolean) - Disabled state (default: false)</li>
                <li><code>className</code> (string) - Additional CSS classes</li>
              </ul>
            </div>

            {/* Button Component */}
            <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
              <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-2">
                Button Component
              </h3>
              <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li><code>variant</code> (string) - Color variant: 'primary', 'secondary', 'success', 'danger', 'warning', 'info', 'dark'</li>
                <li><code>styleType</code> (string) - Style type: 'basic', 'label', 'outline'</li>
                <li><code>size</code> (string) - Size: 'small', 'medium', 'large'</li>
                <li><code>disabled</code> (boolean) - Disabled state</li>
                <li><code>rounded</code> (boolean) - Rounded corners</li>
                <li><code>onClick</code> (function) - Click handler</li>
                <li><code>children</code> (node) - Button content</li>
              </ul>
            </div>

            {/* Card Component */}
            <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
              <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-2">
                Card Component
              </h3>
              <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li><code>children</code> (node) - Card content</li>
                <li><code>className</code> (string) - Additional CSS classes</li>
                <li><code>variant</code> (string) - Border color variant</li>
                <li><code>padding</code> (string) - Padding class (default: 'p-4')</li>
              </ul>
            </div>

            {/* Alert Component */}
            <div>
              <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-2">
                Alert Component
              </h3>
              <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li><code>type</code> (string) - Alert type: 'info', 'warning', 'danger'</li>
                <li><code>title</code> (string) - Alert title</li>
                <li><code>children</code> (node) - Alert content</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FormDocPage
