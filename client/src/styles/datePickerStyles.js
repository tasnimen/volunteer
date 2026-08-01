export const datePickerStyles = `
  .react-datepicker-wrapper {
    width: 100%;
  }
  
  .react-datepicker__input-container {
    width: 100%;
  }
  
  .react-datepicker {
    font-size: 0.875rem !important;
    padding: 0.5rem !important;
    border-radius: 0.75rem !important;
    border: 1px solid #e2e8f0 !important;
    box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1) !important;
  }
  
  .react-datepicker__month-container {
    width: auto !important;
  }
  
  .react-datepicker__header {
    background-color: #10b981 !important;
    border-bottom: 1px solid #059669 !important;
    padding: 0.5rem 0 !important;
    border-radius: 0.5rem 0.5rem 0 0 !important;
  }
  
  .react-datepicker__day-names {
    padding: 0.25rem 0 !important;
  }
  
  .react-datepicker__day,
  .react-datepicker__day-name {
    width: 1.75rem !important;
    line-height: 1.75rem !important;
    margin: 0.15rem !important;
    font-size: 0.75rem !important;
  }
  
  .react-datepicker__day--selected {
    background-color: #10b981 !important;
  }
  
  .react-datepicker__day:hover {
    background-color: #d1fae5 !important;
  }
  
  .react-datepicker__day--today {
    font-weight: bold;
    color: #10b981 !important;
  }

  /* Navigation arrows styling */
  .react-datepicker__navigation {
    position: absolute !important;
    top: 0.5rem !important;
    width: 1.75rem !important;
    height: 1.75rem !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    cursor: pointer !important;
    background: transparent !important;
    border: none !important;
  }

  .react-datepicker__navigation:hover {
    background-color: transparent !important;
    border-color: transparent !important;
  }

  .react-datepicker__navigation--previous {
    left: 0.5rem !important;
  }

  .react-datepicker__navigation--next {
    right: 0.5rem !important;
  }

  .react-datepicker__navigation-icon {
    width: 0.6rem !important;
    height: 0.6rem !important;
    border-color: white !important;
  }

  .react-datepicker__navigation-icon::before,
  .react-datepicker__navigation-icon::after {
    border-color: white !important;
  }
  
  @media (max-width: 640px) {
    .react-datepicker {
      font-size: 0.75rem !important;
    //   padding: 0.375rem !important;
    }
    
    .react-datepicker__day,
    .react-datepicker__day-name {
      width: 1.5rem !important;
      line-height: 1.5rem !important;
      margin: 0.1rem !important;
      font-size: 0.65rem !important;
    }

    .react-datepicker__navigation {
      width: 1.5rem !important;
      height: 1.5rem !important;
      top: 0.4rem !important;
    }

    .react-datepicker__navigation--previous {
      left: 0.3rem !important;
    }

    .react-datepicker__navigation--next {
      right: 0.3rem !important;
    }

    .react-datepicker__navigation-icon {
      width: 0.5rem !important;
      height: 0.5rem !important;
    }
  }
`;
