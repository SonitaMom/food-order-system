# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

ចម្លើយ

1. Props និង State ខុសគ្នាដូចជា
   ​ - Props (Properties): ជាទិន្នន័យដែលបញ្ជូន ពី Component មេ (Parent) ទៅ Component កូន (Child)។ Props គឺ Read-only (Component កូនមិនអាចកែប្រែ Props ដោយផ្ទាល់បានទេ)
   -​​State: ជាទិន្នន័យដែលគ្រប់គ្រង នៅខាងក្នុង Component ផ្ទាល់ ហើយអាចផ្លាស់ប្តូរបានតាមពេលវេលា (តាមរយៈ setState ឬ useState)។ កាលណា State ផ្លាស់ប្តូរ Component នឹង Re-render (បង្ហាញឡើងវិញ) ដោយស្វ័យប្រវត្តិ។

2. ដើម្បីបញ្ជូន onAddToCart ពី Parent ទៅ FoodCard ដោយ Parent បង្កើត function handleAddToCart ដើម្បីបន្ថែមទំនិញចូល cart state បន្ទាប់មកបញ្ជូនវាជា prop ទៅ FoodCard៖ <FoodCard food={food} onAddToCart={handleAddToCart} />។​នៅក្នុង FoodCard ពេលអ្នកប្រើចុចចប៊ូតុង នោះវានឹងហៅ function onclick={() => onAddToCart(food)}។ ដូច្នេះ Child អាចប្រាប់ Parent ឱ្យកែ State បាន។

3. - Subtotal នៃទំនិញនីមួយៗ = price × qty។
   - Grand Total = Subtotal of all items + delivery fee។ យើងប្រើ cart.reduce((sum, item) => sum + item.price \* item.qty, 0) ហើយគណនាពេល render ដោយផ្ទាល់ មិនចាំបាច់ទុកក្នុង State ទេ។

4. Controlled Component គឺ input ដែលតម្លៃរបស់វាត្រូវបាន React State គ្រប់គ្រងតាមរយៈ value និង onChange។ អត្ថប្រយោជន៍ គឺមានកន្លែងតែមួយសម្រាប់រក្សាទិន្នន័យ (single source of truth), validate បានភ្លាមៗពេលវាយ, ងាយស្រួលយកទិន្នន័យទៅ submit, និងអាច reset form បានងាយ។

5. Validation on Phone Number គេប្រើ Regular Expression ដើម្បីពិនិត្យទម្រង់លេខ ឧទាហរណ៍ /^0\d{8,9}$/.test(phone) (ចាប់ផ្តើមដោយ 0 ហើយមាន 9 ឬ 10 ខ្ទង់)។ បើមិនត្រឹមត្រូវ យើងបង្ហាញសារ error ហើយមិនឱ្យ submit form។ យើងក៏អាចអនុញ្ញាតឱ្យវាយតែលេខប៉ុណ្ណោះ ដោយប្រើ value.replace(/\D/g, "")។

6. យើងប្រើ useEffect ដើម្បីរក្សាទុក cart ទៅ LocalStorage រាល់ពេល cart ប្តូរ៖ useEffect(() => { localStorage.setItem("cart", JSON.stringify(cart)); }, [cart]);។ ពេលបើកកម្មវិធីម្តងទៀត យើងអានវិញជា initial state ដោយប្រើ JSON.parse(localStorage.getItem("cart"))។ ត្រូវប្រើ JSON.stringify និង JSON.parse ព្រោះ LocalStorage រក្សាតែ string។

7. ដើម្បីឲ្យ Cart និង Navbar បង្ហាញចំនួនទំនិញភ្លាមៗ គេប្រើ cart state នៅ Parent រួម ហើយបញ្ជូនទិន្នន័យទៅ Navbar និង Cart។ Navbar គណនាចំនួនសរុបពី cart ដូចជា cart.reduce((n, i) => n + i.qty, 0)។ ពេល State ប្តូរ React នឹង re-render គ្រប់ Component ដែលប្រើវាដោយស្វ័យប្រវត្តិ ដូច្នេះចំនួនថ្មីបង្ហាញភ្លាមៗ។
