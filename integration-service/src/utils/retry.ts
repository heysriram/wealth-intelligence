export const retry = async (
  fn: Function,
  retries = 3,
  delay = 1000
) => {

  try {

    return await fn();

  } catch (error) {

    if (retries === 0) {
      throw error;
    }

    console.log(`Retrying... ${retries}`);

    await new Promise((resolve) =>
      setTimeout(resolve, delay)
    );

    return retry(
      fn,
      retries - 1,
      delay * 2
    );
  }
};