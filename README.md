# no-pass-ref-to-parent-repro

Reproduces an issue with the `react-you-might-not-need-an-effect/no-pass-ref-to-parent` ESLint rule from https://github.com/NickvanDyke/eslint-plugin-react-you-might-not-need-an-effect.

## Steps to reproduce

Install dependencies:

```bash
yarn
```

Run ESLint:

```bash
yarn lint
```

Observe the following output:

```
  20:5  warning  Avoid passing refs to parents in an effect. Use `forwardRef` instead                                                                   react-you-might-not-need-an-effect/no-pass-ref-to-parent
  20:5  warning  Avoid calling props inside callbacks registered on refs in an effect. Use `forwardRef` to register the callback in the parent instead  react-you-might-not-need-an-effect/no-pass-ref-to-parent
  20:5  warning  Avoid receiving refs from parents to use in an effect. Use `forwardRef` instead                                                        react-you-might-not-need-an-effect/no-pass-ref-to-parent
```
