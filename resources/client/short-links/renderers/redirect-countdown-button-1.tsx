import {Link} from '@app/dashboard/links/link';
import {useSettings} from '@common/core/settings/use-settings';
import {useCallback, useEffect, useRef, useState} from 'react';
import {buildLongUrlWithUtm} from '@app/dashboard/links/utils/build-long-url-with-utm';
import {Trans} from '@common/i18n/trans';
import {Button, ButtonProps} from '@common/ui/buttons/button';

interface RedirectCountdownButtonProps extends ButtonProps {
  link: Link;
}

export function RedirectCountdownButton({
  link,
  ...buttonProps
}: RedirectCountdownButtonProps) {
  const [isDisabled, setIsDisabled] = useState(true);

  const redirectToLongUrl = useCallback(() => {
    window.location.href = buildLongUrlWithUtm(link);
  }, [link]);

  useEffect(() => {
    // 10-second hidden countdown
    let remainingSeconds = 10;

    const intervalId = setInterval(() => {
      remainingSeconds -= 1;

      if (remainingSeconds <= 0) {
        clearInterval(intervalId);
        setIsDisabled(false); // Enable button after 10 seconds
      }
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  return (
    <Button
      {...buttonProps}
      className={`min-w-128 ${buttonProps.className ?? ''}`}
      disabled={isDisabled || buttonProps.disabled}
      onClick={e => {
        if (isDisabled) {
          e.preventDefault(); // Block clicking before 10s
          return;
        }

        // Preserve any passed onClick
        if (buttonProps.onClick) {
          buttonProps.onClick(e);
        }

        redirectToLongUrl();
      }}
    >
      <Trans message="Click here to Continue" />
    </Button>
  );
}
