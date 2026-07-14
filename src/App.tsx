import { Button } from './components/Button'

const variants = ['primary', 'secondary', 'ghost'] as const
const sizes = ['sm', 'md', 'lg'] as const

function App() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col gap-8 p-8">
      <h1 className="text-2xl font-semibold">Button</h1>

      {variants.map((variant) => (
        <div key={variant} className="flex flex-col gap-3">
          <h2 className="text-sm font-medium capitalize text-gray-500">
            {variant}
          </h2>
          <div className="flex items-center gap-4">
            {sizes.map((size) => (
              <Button key={size} variant={variant} size={size}>
                Button
              </Button>
            ))}
          </div>
        </div>
      ))}

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-gray-500">Disabled</h2>
        <div className="flex items-center gap-4">
          <Button variant="primary" disabled>
            Button
          </Button>
          <Button variant="secondary" disabled>
            Button
          </Button>
          <Button variant="ghost" disabled>
            Button
          </Button>
        </div>
      </div>
    </section>
  )
}

export default App
