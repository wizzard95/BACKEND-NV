import { ZodError } from 'zod'

export const validate = (schema, source = 'body') => (req, res, next) => {
  try {
    req[source] = schema.parse(req[source])
    next()
  } catch (error) {
    if (error instanceof ZodError) {
      const errors = error.issues.map((issue) => ({
        field: issue.path.join('.'),
        message: issue.message,
      }))
      return res.status(400).json({ errors })
    }
    next(error)
  }
}
