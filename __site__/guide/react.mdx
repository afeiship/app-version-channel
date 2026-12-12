---
title: React 更新提示
---

## 使用 Hook 读取最新版本

```tsx
import { useRegisterSW } from 'virtual:pwa-register/react';
import PwaUpdatePrompt from '@jswork/react-pwa-promotion';
import { useLatestVersion } from '@jswork/app-version-channel/react';

export default function PwaUpdate() {
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW();

  const latestVersion = useLatestVersion(needRefresh, {
    base: import.meta.env.BASE_URL,
  });

  return (
    <PwaUpdatePrompt
      open={needRefresh}
      version={latestVersion}
      onUpdate={() => void updateServiceWorker(true)}
      onDismiss={() => setNeedRefresh(false)}
    />
  );
}
```

## 失败降级

版本元数据请求失败时，Hook 返回 `undefined`。更新提示会隐藏版本徽标，但不会阻塞更新流程。

离线环境无法读取最新元数据，因此版本号会等下一次在线检查后再显示。
