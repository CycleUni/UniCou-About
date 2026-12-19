# 立刻體驗 (demo App)

`app/` is UniCou's demo build: the real App running on a recorded sample
course in the reader's browser, with no calls to unicou.app, sign-in or the
database. The guide's `<TryDemo>` buttons load it on click.

To update it, in the UniCou repo:

    cd app && ./tool/build_demo.sh

then replace `docs/public/demo/app/` here with `app/build/demo/`.
