 
# Savings Planner

Savings Planner is a simple web application built with React that helps users track and manage their savings goals. It allows users to create goals, add contributions, and monitor progress in an easy and organized way.

---

## Features

### Goal Management
- Create multiple savings goals with a target amount
- Track progress using progress bars
- Add money to goals anytime
- Edit existing goals
- Delete goals when no longer needed

### Currency Support
- Supports INR (Indian Rupee) and USD (US Dollar)
- Live INR to USD exchange rate conversion
- Exchange rates refresh automatically every 60 seconds
- Displays INR goals converted to USD

### Dashboard
- Shows total target amount
- Shows total saved amount
- Displays overall progress percentage
- Shows completion message when a goal is achieved

### User Experience
- Responsive design for all screen sizes
- Clean and minimal UI
- Smooth progress updates
- Input validation
- Confirmation before deleting a goal

---

## Tech Stack

- React
- Tailwind CSS
- Lucide React
- Exchange Rate API

---

## How to Use

1. Click **Add New Goal**
2. Enter goal name and target amount
3. Select currency (INR or USD)
4. Click **Create Goal**

### Add Money
- Enter the amount
- Click **Add Money**
- Progress updates instantly

### Edit a Goal
- Click the edit icon
- Update goal details
- Save changes

### Delete a Goal
- Click the delete icon
- Confirm deletion

---

## Goal Completion

- Progress bar turns green when the target is reached
- Completion message is displayed
- Adding more money is disabled for completed goals
- Goals can still be edited or deleted

---

## Notes

- Data is stored in browser memory and resets on refresh
- No backend or authentication is required
- Uses a free exchange rate API

---

## Future Improvements

- Save data using local storage
- Add categories for goals
- Charts and analytics
- Export data as CSV
- Dark mode support
- Goal deadlines

---

Built to help users save money in a simple and organized way.
