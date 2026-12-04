/**
 * Component that throws on render, used to trigger the error boundary.
 *
 * @param props - The message of the thrown error
 */
export const ThrowingComponent = ({ message }: { message: string }): never => {
  throw new Error(message);
};
