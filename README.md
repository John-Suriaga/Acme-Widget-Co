# Acme Widget Co - Sales System

A clean, simple shopping basket system for Acme Widget Co with product catalogue, delivery rules, and special offers.

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` to see the application.
![Project Screenshot](Screenshot.png)

## 📁 Project Structure

```
src/
├── core/                 # Business logic
│   └── Basket.ts        # Basket class with add/total methods
├── data/                # Data definitions
│   └── catalogue.ts     # Products, delivery rules, offers
├── components/          # React components
│   └── App.tsx          # Main application component
├── styles/              # CSS styles
│   └── App.css          # Application styles
├── types/               # TypeScript types
│   └── index.ts         # Type definitions
├── tests/               # Test files
│   └── Basket.test.ts   # Basket unit tests
└── main.tsx             # Application entry point
```

## 🎯 How It Works

### Basket Class (`core/Basket.ts`)

The `Basket` class is the core of the system. It's initialized with:
- **Products**: Array of product objects (code, name, price)
- **Delivery Rules**: Array of rules defining delivery costs based on order total
- **Offers**: Array of offer objects with an `apply` function

**Key Methods:**
- `add(productCode: string)` - Adds a product to the basket
- `total()` - Calculates total cost including discounts and delivery
- `getItems()` - Returns all items in the basket
- `clear()` - Clears all items from the basket

**Calculation Flow:**
1. Calculate subtotal from all items
2. Apply all offers to calculate discount
3. Calculate delivery cost based on order total after discounts
4. Return final total (rounded to 2 decimal places)

### Offer System (`data/catalogue.ts`)

The offer system is flexible - each offer has:
- `productCode`: Product the offer applies to
- `description`: Human-readable description
- `apply(items: string[]): number`: Function that calculates discount

The current "buy one red widget, get the second half price" offer:
- Counts red widgets in the basket
- Applies 50% discount to every second red widget (pairs)
- Example: 3 red widgets = 1 full price + 1 half price + 1 full price

### Delivery Rules (`data/catalogue.ts`)

Delivery costs are calculated based on order total **after discounts**:
- Rules are sorted by `minAmount` in descending order
- First rule where `orderTotal >= minAmount` is applied
- Rules: $90+ (free), $50-$89.99 ($2.95), under $50 ($4.95)

### React Component (`components/App.tsx`)

The React component:
- Manages basket state
- Displays products with add buttons
- Shows basket items with quantity controls
- Calculates and displays subtotal, discount, delivery, and total
- Handles add/remove/clear operations

## ✅ Test Cases

All test cases pass:

| Products | Expected Total | Status |
|----------|---------------|--------|
| B01, G01 | $37.85 | ✅ |
| R01, R01 | $54.37 | ✅ |
| R01, G01 | $60.85 | ✅ |
| B01, B01, R01, R01, R01 | $98.27 | ✅ |

Run tests: `npm run test`

## 📋 Assumptions

1. **Offer Application**: The "buy one red widget, get the second half price" offer applies to pairs. If there are an odd number of red widgets, the extra one is charged at full price.

2. **Delivery Calculation**: Delivery costs are calculated based on the order total **after discounts** are applied, not the original subtotal.

3. **Rounding**: Totals are rounded to 2 decimal places using `Math.round()` for intermediate calculations to avoid floating-point precision issues.

4. **Product Validation**: The `add()` method validates that the product code exists before adding it to the basket, throwing an error if invalid.

5. **Delivery Rules**: Delivery rules must include a rule with `minAmount: 0` to handle orders that don't match any other threshold.

6. **Basket State**: The basket maintains items as an array of product codes. Multiple items of the same product are represented as multiple entries.

## 🌟 Key Files & Architectural Decisions

### ⭐ `core/Basket.ts` - The Heart of the System

**Why it's important:**
- Clean, focused class with single responsibility
- Efficient product lookup using `Map` for O(1) access
- Smart delivery rule matching with pre-sorted rules
- Flexible offer system that can handle multiple offers
- Proper rounding to avoid floating-point precision issues

**Key design decisions:**
- Uses `Map` for product lookup instead of array search
- Pre-sorts delivery rules in constructor for efficient matching
- Separates calculation logic into private methods
- Returns defensive copies of items array

### ⭐ `data/catalogue.ts` - Configuration as Code

**Why it's important:**
- All business rules in one place
- Easy to modify products, prices, delivery rules, and offers
- Offers are functions, making them flexible and testable
- Clear separation of data from logic

**Key design decisions:**
- Offers are functions that take items and return discount amount
- Delivery rules sorted by minimum amount (descending)
- Products defined as simple objects for easy extension

### ⭐ `components/App.tsx` - Clean React Component

**Why it's important:**
- Simple state management without over-engineering
- Uses `useMemo` for expensive calculations (subtotal, discount, delivery)
- Clear separation between UI and business logic
- Handles edge cases (empty basket, error states)

**Key design decisions:**
- Basket instance created once with `useState` initializer
- Calculations memoized to avoid unnecessary recalculations
- Simple, straightforward component structure
- No unnecessary abstractions or hooks

### ⭐ File Organization

**Why it matters:**
- Clear separation: core logic, data, components, styles, types
- Easy to find files by purpose
- Scalable structure without over-engineering
- Tests co-located with source code

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run test` - Run unit tests
- `npm run lint` - Lint code
- `npm run format` - Format code with Prettier

## 🧪 Testing

Tests are located in `src/tests/Basket.test.ts` and cover:
- All required test cases from the specification
- Edge cases (empty basket, single items)
- Offer calculations
- Delivery cost calculations

## 💻 Technology Stack

- **TypeScript** - Type safety
- **React** - UI framework
- **Vite** - Build tool and dev server
- **Vitest** - Unit testing
- **ESLint** - Code linting
- **Prettier** - Code formatting

## 📝 Code Quality

- TypeScript strict mode enabled
- ESLint for code quality
- Prettier for consistent formatting
- All tests passing
- Clean, readable code with minimal comments
