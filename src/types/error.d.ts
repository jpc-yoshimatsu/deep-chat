// カスタムエラーインターフェース
export {}

declare global {
  interface AppError {
    statusCode: number
    message: string
    code?: string
    details?: any
  }
}
