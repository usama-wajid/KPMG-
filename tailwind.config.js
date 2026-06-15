/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontSize: {
        '4xl': '40px',
        '3xl': '32px',
        '2.5xl': '30px',
        '2xl': '24px',
        xl: '19px',
        lg: '17px',
        base: '15px',
        sm: '13px',
        xs: '12px',
      },
      colors: {
        'k-grey-text': '#636366',
        'k-grey-light': '#AEAEB2',
        'k-grey-bg': '#F2F2F780',
        'k-black': '#01021D',
        'k-grey-200': '#F2F2F7',
        'k-grey-500': '#EBEBEF',
        'k-light-blue': '#4898F3',
        'k-light-blue-300': '#ADD2FD',
        'k-dark-blue': '#086DE1',
        'k-medium-blue': '#007AFF',
        'k-blue': '#01032C',
        'k-blue-text': '#030A74',
        'k-border': '#E5E5EA',
        'k-input-border': '#D1D1D6',
        'k-dark-blue-85': '#086DE1D9',
        'k-error': '#D70015',
        'k-success': '#248A3D',
        'k-sky-blue-light': '#D4EBFF',
        'k-sky-blue': '#ADD2FD',
      },
      backgroundImage: {
        auth_gradient:
          'linear-gradient(293.76deg, #02042B 15.73%, #030A74 80.45%, #10178A 95.16%)',
        second_gradient:
          'linear-gradient(293.76deg, rgba(2, 4, 43, 0) 0%, rgba(2, 4, 43, 0.39) 39%, rgba(2, 4, 43, 1) 100%)',
        stepper_gradient:
          'linear-gradient(90deg, #8DC2FF 0%, #027BFF 50.41%, #040B75 100%)',
        success_gradient: 'linear-gradient(180deg, #248A3D 0%, #18AD3D 100%)',
        error_gradient: 'linear-gradient(180deg, #D70015 0%, #E9453D 100%)',
        g_gradient:
          'linear-gradient(293.76deg, #02042B 15.73%, #030A74 80.45%, #10178A 95.16%)',
        f_gradient:
          'linear-gradient(180deg, rgba(2, 4, 43, 0) 0%, rgba(2, 4, 43, 0.39) 56.25%, #02042B 100%)',
      },
      boxShadow: {
        auth_box: '0px 5px 30px 0px #00000014',
        tab_shadow: '0px 4px 10px 0px #00000014',
        border: 'rgba(0, 0, 0, 0.16) 0px 1px 4px, #01021D 0px 0px 0px 1px',
        border_error:
          'rgba(0, 0, 0, 0.16) 0px 1px 4px, #D70015 0px 0px 0px 1px',
      },
    },
  },
  plugins: [],
};
