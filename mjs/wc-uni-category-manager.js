import { _wcl } from 'https://unpkg.com/uni-input-field/mjs/common-lib.js';
import { _wccss } from 'https://unpkg.com/uni-input-field/mjs/common-css.js';
import { colorPalette as _uniColorPalette } from 'https://unpkg.com/uni-input-field/mjs/uni-css.js';
import 'https://unpkg.com/msc-dialogs/mjs/wc-msc-dialogs.js';
import 'https://unpkg.com/msc-scroll-fader/mjs/wc-msc-scroll-fader.js';
import 'https://unpkg.com/uni-input-field/mjs/wc-uni-input-field.js';
import 'https://unpkg.com/uni-button-field/mjs/wc-uni-button-field.js';
import Mustache from 'https://unpkg.com/uni-input-field/mjs/mustache.js';

const defaults = {
  categories: [],
  webservice: {
    urls: {
      listings: 'https://api.bid.yahoo.com/api/booth/v1/iom/stores/Y2066952760/categories?scope=allWithQuantity',
      create: 'https://api.bid.yahoo.com/api/config/v1/iom/store/categories',
      edit: 'https://api.bid.yahoo.com/api/config/v1/iom/store/categories/{{categoryId}}',
      delete: 'https://api.bid.yahoo.com/api/config/v1/iom/store/categories/{{categoryId}}',
      order: 'https://api.bid.yahoo.com/api/config/v1/iom/store/categories/{{categoryId}}/reorder'
    },
    credentials: 'include',
    params: {},
    headers: {
      'Content-Type': 'application/json',
    },
    timeout: 10000
  },
  l10n: {
    inputPlaceholder: 'input category name',
    inputErrorMessage: 'input category name, please.'
  }
};

const booleanAttrs = []; // booleanAttrs default should be false
const objectAttrs = ['categories', 'l10n'];
const customEvents = {
  error: 'uni-category-manager-error'
};

const template = document.createElement('template');
template.innerHTML = `
<style>
${_wccss}
${_uniColorPalette}

:host {
  position: relative;
  display: block;
}

.main {
  msc-dialogs {
    --msc-dialogs-background-color: rgba(255 255 255);
    --msc-dialogs-box-shadow: 0 4px 18px 0 rgba(0 0 0/.2);
    --msc-dialogs-backdrop-background-color: var(--ct_surface_dim);
    --msc-dialogs-border-radius: 28px;
    --msc-dialogs-padding: 32px;

    @media screen and (max-width: 767px) {
      --msc-dialogs-padding: 16px;
    }
  }
}

/* dialog content */
.dialog-content {
  --dialog-title: var(--uni-category-manager-form-title-add, '新增分類名稱');
  --dialog-content: '';
  --content-inline-size: 400px;

  @media screen and (max-width: 767px) {
    --content-inline-size: 100%;
  }

  &[data-mode=add-category] {
    --dialog-title: var(--uni-category-manager-form-title-add, '新增分類名稱');
  }

  &[data-mode=edit-category] {
    --dialog-title: var(--uni-category-manager-form-title-edit, '編輯分類名稱');
  }

  &[data-mode=delete] {
    --dialog-title: '';
    --dialog-content: var(--uni-category-manager-delete-content, '確定刪除分類嗎？');
  }

  inline-size: var(--content-inline-size);
  display: flex;
  flex-direction: column;
  gap: 20px;

  & > * {
    inline-size: 100%;
  }

  .dialog-content__head__title {
    font-size: 1.125em;
    font-weight: 500;
    color: var(--ct_text_main_general);
    line-height: 1.3;

    &::before {
      content: var(--dialog-title);
    }

    &:not(:empty)::before {
      content: none;
    }
  }

  .dialog-content__body__content {
    color: var(--ct_text_main_subtle);
    line-height: 1.3;

    &::before {
      content: var(--dialog-content);
    }

    &:not(:empty)::before {
      content: none;
    }
  }

  .dialog-content__foot {
    display: flex;
    justify-content: end;
    gap: 8px;

    button {
      --button-text: var(--uni-category-manager-dialog-button-confirm, '確定');

      &[data-type=confirm] {
        --button-text: var(--uni-category-manager-dialog-button-confirm, '確定');
      }

      &[data-type=cancel] {
        --button-text: var(--uni-category-manager-dialog-button-cancel, '取消');
      }

      span {
        padding-inline: 12px;

        &::before {
          content: var(--button-text);
        }
      }
    }
  }
}

/* uni-input-field */
uni-input-field {
  --show-required-sign: 'false';
  --show-counter: 'false';

  &:has(input[required]) {
    --show-required-sign: 'true';
  }

  &:not([data-hide-counter]):has(input[maxlength]) {
    --show-counter: 'true';
  }

  :nth-child(n + 2 of [slot="input"]) {
    display: none;
  }

  [slot="input"] {
    margin: 0;
    padding: 0;
    outline: 0 none;
    resize: none;
    appearance: none;
    box-shadow: none;

    display: inline-grid;
    align-content: center;

    font-size: 16px;
    line-height: 1.4;
    color: var(--text-color);
    inline-size: 100%;
    block-size: var(--block-size);
    box-sizing: border-box;
    padding-inline: var(--padding-inline);
    text-overflow: ellipsis;
    border: 1px solid var(--border-color);
    background-color: var(--background-color);
    border-radius: var(--border-radius);
    caret-color: var(--caret-color);

    &::placeholder {
      color: var(--placeholder-color);
    }
  }
}

[inert] uni-input-field {
  --interactivity: inert;
}

/* uni-button-field */
uni-button-field [slot=button] {
  outline: 0 none;
  resize: none;
  appearance: none;
  box-shadow: none;
  box-sizing: border-box;
  white-space: nowrap;
  display: flex;
  align-items: center;
  justify-content: center;

  min-inline-size: var(--button-min-inline-size);
  block-size: var(--button-block-size);

  font-size: var(--button-font-size) !important;
  border: var(--button-border-size) solid transparent;
  color:
    var(--NORMAL, var(--text-color-normal))
    var(--DISABLED, var(--text-color-disabled))
    var(--HOVER, var(--text-color-hover))
    var(--ACTIVE, var(--text-color-active))
  ;
  background-color:
    var(--NORMAL, var(--background-color-normal))
    var(--DISABLED, var(--background-color-disabled))
    var(--HOVER, var(--background-color-hover))
    var(--ACTIVE, var(--background-color-active))
  ;
  border-color:
    var(--NORMAL, var(--border-color-normal))
    var(--DISABLED, var(--border-color-disabled))
    var(--HOVER, var(--border-color-hover))
    var(--ACTIVE, var(--border-color-active))
  ;
  opacity: var(--button-opacity);

  padding: var(--button-padding);
  border-radius: var(--button-block-size);

  transition:
    color .15s ease,
    border-color .15s ease,
    background-color .15s ease,
    opacity .15s ease
  ;
}

[inert] uni-button-field [slot=button] {
  --NORMAL: var(--OFF);
  --DISABLED: var(--ON);
  --HOVER: var(--OFF);
  --ACTIVE: var(--OFF);

  --button-opacity: .2;
}

/* category manager */
.uni-category-manager {
  --main-gap: 8px;
  --indicator-delta: calc((var(--main-gap) + 1px) / 2);

  /* mode */
  --mode: 'normal'; /* normal || sort */

  /* head */
  --head-title-normal: var(--uni-category-manager-sub-content-normal, '分類列表');
  --head-title-sort: var(--uni-category-manager-sub-content-sort, '拖曳排序，子分類僅能在同層移動');
  --head-title: var(--head-title-normal);

  --head-action-color-normal: var(--ct_text_moderate_general);
  --head-action-color-active: var(--ct_text_moderate_subtle);
  --head-action-color: var(--head-action-color-normal);

  --head-action-normal: var(--uni-category-manager-sub-content-action-normal, '調整排序');
  --head-action-sort: var(--uni-category-manager-sub-content-action-sort, '結束排序');
  --head-action: var(--head-action-normal);

  /* i13n */
  --text-add-main-category: var(--uni-category-manager-add-main-category, '新增主分類');
  --text-add-sub-category: var(--uni-category-manager-add-sub-category, '新增子分類');

  &[data-mode='sort'] {
    --mode: 'sort';
  }

  button {
    flex-shrink: 0;
    font-size: 0;
    appearance: none;
    box-shadow: unset;
    border: unset;
    background: transparent;
    -webkit-user-select: none;
    user-select: none;
    pointer-events: auto;
    margin: 0;
    padding: 0;
    outline: 0 none;

    &[inert] {
      opacity: .2;
    }
  }

  .container {
    @container style(--mode: 'sort') {
      --head-title: var(--head-title-sort);
      --head-action: var(--head-action-sort);
    }
  }

  /* head */
  .category-manager__head {
    display: flex;
    justify-content: space-between;
    align-items: center;

    .category-manager__head__title {
      font-size: .875em;
      font-weight: 500;
      line-height: 2;
      color: var(--ct_text_main_general);

      &::before {
        content: var(--head-title);
      }
    }

    button {
      font-size: .875em;
      font-weight: 500;
      line-height: 2;
      color: var(--head-action-color);

      &::before {
        content: var(--head-action);
      }
    }
  }

  .action-unit {
    --sign-arrow-down: path('M10.7854 13.4896C10.3514 13.9235 9.64792 13.9235 9.21401 13.4896L3.75879 8.03439L5.173 6.62018L9.99968 11.4469L14.8264 6.62018L16.2406 8.03439L10.7854 13.4896Z');
    --sign-arrow-up: path(evenodd, 'M9.2145 6.51135C9.64841 6.07743 10.3519 6.07743 10.7858 6.51135L16.2411 11.9666L14.8268 13.3808L10.0002 8.5541L5.17349 13.3808L3.75928 11.9666L9.2145 6.51135Z');
    --sign-dragable: path('M15.8609 4.77783H4.13867V6.36672H15.8609V4.77783Z M15.8609 13.6334H4.13867V15.2223H15.8609V13.6334Z M15.8609 9.20561H4.13867V10.7945H15.8609V9.20561Z');
    --sign-pen: path('M16.4092 4.30686L15.6753 3.57302C14.8875 2.78523 13.6087 2.78523 12.8209 3.57302L3.95556 12.4438C3.85304 12.5463 3.7775 12.6812 3.74512 12.8215L3.02208 16.032C2.96273 16.291 3.04366 16.5608 3.23252 16.7497C3.37821 16.8953 3.57785 16.9763 3.78289 16.9763C3.83685 16.9763 3.89621 16.9709 3.95017 16.9601L7.16069 16.2371C7.30638 16.2047 7.43588 16.1345 7.5384 16.0266L16.4092 7.16126C16.7923 6.77815 16.9973 6.27634 16.9973 5.73675C16.9973 5.19717 16.7869 4.68996 16.4092 4.31225V4.30686ZM6.59952 14.7694L4.8081 15.1741L5.21279 13.3827L12.1896 6.40584L13.5817 7.79796L6.60492 14.7748L6.59952 14.7694ZM15.3084 6.0605L14.6717 6.69721L13.2796 5.30509L13.9163 4.66838C14.0997 4.48492 14.3911 4.48492 14.5746 4.66838L15.3084 5.40221C15.3947 5.48855 15.4433 5.60725 15.4433 5.73136C15.4433 5.85546 15.3947 5.97417 15.3084 6.0605Z');
    --sign-recycle-bin: path('M2.94141 5.74528V7.27489H4.33293V14.8167C4.33293 16.2507 5.49607 17.4139 6.93007 17.4139H13.0698C14.5038 17.4139 15.6669 16.2507 15.6669 14.8167V7.27489H17.0584V5.74528H2.94141ZM14.1373 14.8167C14.1373 15.4062 13.6593 15.8842 13.0698 15.8842H6.92476C6.33523 15.8842 5.85722 15.4062 5.85722 14.8167V7.27489H14.1373V14.8167Z M12.8573 2.5639H7.14252V4.09351H12.8573V2.5639Z M9.0386 9.05943H7.50899V13.5845H9.0386V9.05943Z M12.4908 9.05943H10.9612V13.5845H12.4908V9.05943Z');
    --sign: var(--sign-arrow-up);

    --sign-bgc-normal: transparent;
    --sign-bgc-active: rgba(0 0 0/.04);
    --sign-bgc: var(--sign-bgc-normal);

    --sign-color-normal: var(--ct_text_main_general);
    --sign-color-active: var(--ct_text_main_subtle);
    --sign-color: var(--sign-color-normal);

    --sign-rotate-normal: 0deg;
    --sign-rotate-active: 180deg;
    --sign-rotate: var(--sign-rotate-normal);

    &:focus-visible {
      --sign-bgc: var(--sign-bgc-active);
    }

    @media (hover: hover) {
      &:hover {
        --sign-bgc: var(--sign-bgc-active);
      }
    }

    flex-shrink: 0;
    position: relative;
    inline-size: 28px;
    aspect-ratio: 1/1;
    outline: 0 none;

    &::before {
      content: '';
      position: absolute;
      inset: 0;
      margin: auto;
      inline-size: 24px;
      aspect-ratio: 1/1;
      background-color: var(--sign-bgc);
      border-radius: 24px;

      transition: background-color .15s ease;
    }

    &:after {
      content: '';
      position: absolute;
      inset: 0;
      margin: auto;
      inline-size: 20px;
      aspect-ratio: 1/1;
      background-color: var(--sign-color);
      clip-path: var(--sign);

      transition:
        rotate .15s ease,
        background-color .15s ease;
      rotate: var(--sign-rotate);
    }

    &[data-type="expand"] {
      --sign: var(--sign-arrow-up);
    }

    &[data-type="edit"] {
      --sign: var(--sign-pen);
    }

    &[data-type="delete"] {
      --sign: var(--sign-recycle-bin);
    }

    &[data-type="dragable"] {
      --sign: var(--sign-dragable);
    }
  }

  /* body */
  .category-manager__body {
    msc-scroll-fader {
      max-block-size: calc(
        90dvb
        - 40px
        - 28px
        - var(--main-gap) * 2
        - var(--msc-dialogs-padding) * 2
      );
      padding-block: var(--main-gap);
    }

    .category-manager__body__list {
      display: flex;
      flex-direction: column;
      gap: var(--main-gap);
    }

    .category-unit {
      --head-padding-block-end-normal: 8px;
      --head-padding-block-end-active: 0px;
      --head-padding-block-end: var(--head-padding-block-end-normal);

      --body-block-size-normal: auto;
      --body-block-size-active: 0px;
      --body-block-size: var(--body-block-size-normal);

      --body-action-block-size-normal: auto;
      --body-action-block-size-active: 0px;
      --body-action-block-size: var(--body-action-block-size-normal);

      --border-color-normal: var(--ct_divider_main_subtle);
      --border-color-active: transparent;
      --border-color: var(--border-color-normal);

      --text-color-normal: var(--ct_text_main_general);
      --text-color-active: var(--ct_text_main_subtle);
      --text-color: var(--text-color-normal);

      --main-bgc-normal: rgba(250 250 250);
      --main-bgc-active: rgba(0 0 0/.04);
      --main-bgc: var(--main-bgc-normal);

      &[data-status="expanded"] {}

      &[data-status="collapsed"] {
        --head-padding-block-end: var(--head-padding-block-end-active);
        --body-block-size: var(--body-block-size-active);
        --border-color: var(--border-color-active);

        [data-type=expand] {
          --sign-rotate: var(--sign-rotate-active);
        }
      }

      /* indicator */
      &[data-indicate] {
        & > .indicator {
          --indicator-display: block;
        }
        
        --main-bgc: var(--main-bgc-active);
      }

      &[data-indicate=start] {
        --indicator-inset: calc(var(--indicator-delta) * -1) auto auto 0;
      }

      &[data-indicate=end] {
        --indicator-inset: calc(100% + var(--indicator-delta)) auto auto 0;
      }

      &[data-indicate=none] {
        & > .indicator {
          --indicator-display: none;
        }
      }

      /* drag target */
      &[inert],
      &[data-dragging] {
        --text-color: color-mix(in srgb, var(--text-color-normal) 30%, transparent);
        
        .action-unit {
          --sign-color: color-mix(in srgb, var(--sign-color-normal) 30%, transparent);
        }
      }

      @container style(--mode: 'sort') {
        --head-padding-block-end: var(--head-padding-block-end-active);
        --border-color: var(--border-color-active);

        &,&[data-status] {
          --body-block-size: var(--body-block-size-normal);
        }

        &:has(:nth-child(1 of .sub-category-unit)) {
          --head-padding-block-end: var(--head-padding-block-end-normal);
          --border-color: var(--border-color-normal);
        }
      }

      position: relative;
      border: 1px solid var(--at_black-opacity_thick);
      padding: 16px;
      border-radius: 20px;
      background-color: var(--main-bgc);
      outline: 0 none;

      @container style(--mode: 'sort') {
        --body-block-size: var(--body-block-size-normal);
        --body-action-block-size: var(--body-action-block-size-active);
      }

      .category-unit__head {
        inline-size: 100%;
        padding-block-end: var(--head-padding-block-end);
        border-block-end: 1px solid var(--border-color);
        display: flex;
        justify-content: space-between;
        gap: 16px;

        transition: padding-block-end .15s ease;

        @media (hover: hover) {
          &:hover {
            --text-color: var(--text-color-active);

            .action-unit[data-type=expand] {
              --sign-bgc: var(--sign-bgc-active);
            }
          }
        }

        .category-unit__head__start {
          flex-grow: 1;
          min-inline-size: 0;
          display: flex;
          align-items: center;
          gap: 6px;

          p {
            color: var(--text-color);
            transition: color .15s ease;
          }

          @container style(--mode: 'sort') {
            .action-unit {
              --sign: var(--sign-dragable);
              --sign-rotate: var(--sign-rotate-normal);
            }
          }
        }

        .category-unit__head__end {
          inline-size: auto;
          flex-shrink: 0;
          display: flex;
          gap: 8px;
          overflow: hidden;

          interpolate-size: allow-keywords;
          transition: inline-size .15s ease;

          @container style(--mode: 'sort') {
            inline-size: 0;
          }
        }
      }

      .category-unit__body {
        block-size: var(--body-block-size);
        padding-inline-start: 34px;
        overflow: hidden;
        interpolate-size: allow-keywords;
        transition: block-size .2s ease;

        .category-unit__body__subcategories {
          inline-size: 100%;
        }

        .category-unit__body__action {
          block-size: var(--body-action-block-size);
          overflow: hidden;
          interpolate-size: allow-keywords;
          transition: block-size .15s ease;
        }

        .sub-category-unit {
          --bgc-normal: transparent;
          --bgc-active: rgba(0 0 0/.04);
          --bgc: var(--bgc-normal);

          position: relative;
          inline-size: 100%;
          padding-block: 8px;
          display: flex;
          justify-content: space-between;
          gap: 16px;
          outline: 0 none;
          
          &::before {
            content: '';
            position: absolute;
            inset: 0 auto auto 0px;
            inline-size: 100%;
            block-size: 100%;
            background-color: var(--bgc);
            border-radius: 12px;
            interactivity: inert;
            pointer-events: none;

            transition: background-color .15s ease;
          }

          /* drag target */
          &[inert],
          &[data-dragging] {
            --text-color: color-mix(in srgb, var(--text-color-normal) 30%, transparent);
            
            .action-unit {
              --sign-color: color-mix(in srgb, var(--sign-color-normal) 30%, transparent);
            }
          }

          @media (hover: hover) {
            &:hover {
              --text-color: var(--text-color-active);

              .action-unit[data-type=dragable] {
                --sign-bgc: var(--sign-bgc-active);
              }
            }
          }

          /* indicator */
          &[data-indicate] {
            & > .indicator {
              --indicator-display: block;
            }

            --bgc: var(--bgc-active);
          }

          &[data-indicate=start] {
            --indicator-inset: 0 auto auto 0;
          }

          &[data-indicate=end] {
            --indicator-inset: auto auto 0 0;
          }

          .sub-category-unit__start {
            flex-grow: 1;
            min-inline-size: 0;
            display: flex;
            align-items: center;

            .action-unit {
              inline-size: 0;
              margin-inline-end: 0;
              overflow: hidden;

              transition:
                margin-inline-end .15s ease,
                inline-size .15s ease;

              @container style(--mode: 'sort') {
                inline-size: 28px;
                margin-inline-end: 6px;
              }
            }

            p {
              color: var(--text-color);
              line-height: 28px;
              transition: color .15s ease;
            }
          }

          .sub-category-unit__end {
            inline-size: auto;
            flex-shrink: 0;
            display: flex;
            gap: 8px;
            overflow: hidden;

            interpolate-size: allow-keywords;
            transition: inline-size .15s ease;

            @container style(--mode: 'sort') {
              inline-size: 0;
            }
          }
        }
      }
    }
  }

  /* buttons */
  .btn-sub-category {
    --accent-color-normal: var(--ct_text_moderate_general);
    --accent-color-active: var(--ct_text_moderate_subtle);
    --accent-color: var(--accent-color-normal);

    &:focus-visible {
      --accent-color: var(--accent-color-active);
    }

    @media (hover: hover) {
      &:hover {
        --accent-color: var(--accent-color-active);
      }
    }

    font-size: 16px;
    color: var(--accent-color);
    inline-size: 100%;
    padding-block: 8px;
    display: flex;
    align-items: center;
    justify-content: flex-start;

    &::before {
      content: '';
      inline-size: 20px;
      aspect-ratio: 1/1;
      background-color: var(--accent-color);
      margin: 4px;
      display: block;
      clip-path: path('M15.7055 10.7975V9.20261H10.8013L10.7973 4.29449H9.20242L9.19849 9.20261H4.29361L4.29361 10.7975L9.20242 10.8015L9.20242 15.7056H10.7973L10.7973 10.8015L15.7055 10.7975Z');
      transition: background-color .15s ease;
    }

    &::after {
      content: var(--text-add-sub-category);
    }
  }

  .btn-add-category {
    --accent-color-normal: var(--ct_text_moderate_general);
    --accent-color-active: var(--ct_text_moderate_subtle);
    --accent-color: var(--accent-color-normal);

    &:focus-visible {
      --accent-color: var(--accent-color-active);
    }

    @media (hover: hover) {
      &:hover {
        --accent-color: var(--accent-color-active);
      }
    }

    font-size: 16px;
    inline-size: 100%;
    block-size: 60px;
    box-shadow: inset 0 0 0 1px var(--at_black-opacity_thick);
    box-sizing: border-box;
    color: var(--accent-color);
    padding-inline: 16px;
    margin-block-start: var(--main-gap);
    border-radius: 20px;
    background-color: rgba(250 250 250);
    display: flex;
    align-items: center;
    justify-content: flex-start;

    overflow: hidden;
    transition:
      color .15s ease,
      block-size .15s ease,
      margin-block-start .15s ease;

    &::before {
      content: '';
      inline-size: 20px;
      aspect-ratio: 1/1;
      background-color: var(--accent-color);
      margin: 4px;
      display: block;
      clip-path: path('M15.7055 10.7975V9.20261H10.8013L10.7973 4.29449H9.20242L9.19849 9.20261H4.29361L4.29361 10.7975L9.20242 10.8015L9.20242 15.7056H10.7973L10.7973 10.8015L15.7055 10.7975Z');
      transition: background-color .15s ease;
    }

    &::after {
      content: var(--text-add-main-category);
    }

    @container style(--mode: 'sort') {
      block-size: 0;
      margin-block-start: 0;
    }
  }

  /* indicator */
  .indicator {
    --inset: var(--indicator-inset, 0 auto auto 0);
    --display: var(--indicator-display, none);

    --accent-color: var(--at_primary_general);
    --sign: path('M4.5 1.13684C5.83333 1.90665 5.83333 3.83115 4.5 4.60095L3 5.46697C1.66667 6.23677 -9.53674e-07 5.27452 -9.53674e-07 3.73492V2.00287C-9.53674e-07 0.463273 1.66667 -0.49898 3 0.27082L4.5 1.13684Z');

    position: absolute;
    inset: var(--inset);
    inline-size: 100%;
    block-size: 1px;
    background-color: var(--accent-color);
    interactivity: inert;
    display: var(--display);

    &::before,
    &::after {
      content: '';
      position: absolute;
      inset: -2.5px auto auto 0px;
      inline-size: 6px;
      aspect-ratio: 1/1;
      background-color: var(--accent-color);
      clip-path: var(--sign);
      display: block;
    }

    &::after {
      inset: -2.5px 0px auto auto;
      scale: -1 1;
    }
  }
}

.uni-category-manager__drag-canvas {
  position: fixed;
  inset: -200px auto auto 0;
  padding: 16px;
  background: transparent;
  pointer-events: none;
  z-index: -1;
}

.uni-category-manager__drag-image {
  --accent-color: var(--ct_text_main_general);

  inline-size: 300px;
  block-size: 56px;
  border-radius: 20px;
  padding-inline: 12px;
  background-color: var(--at_quaternary_palest);
  box-shadow: 0 2px 8px 0 rgba(0 0 0 / .25);
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 8px;

  &::before {
    flex-shrink: 0;
    content: '';
    inline-size: 24px;
    aspect-ratio: 1/1;
    background-color: var(--accent-color);
    clip-path: path('M19.0335 5.7334L4.9668 5.7334V7.64007L19.0335 7.64007V5.7334Z M19.0335 16.3601H4.9668L4.9668 18.2667H19.0335V16.3601Z M19.0335 11.0467L4.9668 11.0467V12.9534L19.0335 12.9534V11.0467Z');
  }

  &::after {
    flex-grow: 1;
    min-inline-size: 0px;

    content: attr(data-content);
    color: var(--accent-color);
    line-height: 1.5;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
}

.dialog-category-manager-content {
  --content-inline-size: 600px;

  @media screen and (max-width: 767px) {
    --content-inline-size: 100%;
  }

  inline-size: var(--content-inline-size);

  .dialog-category-manager-content__head {
    font-size: 1.125em;
    color: var(--ct_text_main_general);
    font-weight: 500;
    line-height: 1.3;
    margin-block-end: 16px;
  }
}
</style>

<div class="main" ontouchstart="">
  <!-- category-manager -->
  <msc-dialogs id="dialog-category-manager">
    <div class="dialog-category-manager-content">
      <div class="dialog-category-manager-content__head">
        <p class="text-overflow">自訂分類</p>
      </div>

      <div class="dialog-category-manager-content__main">
        <div class="uni-category-manager" data-mode="normal">
          <div class="container">
            <div class="category-manager__head">
              <p class="category-manager__head__title"></p>
              <button type="button" data-act="switch-mode"></button>
            </div>

            <div class="category-manager__body">
              <msc-scroll-fader>
                <div class="category-manager__body__list"></div>

                <button
                  type="button"
                  class="btn-add-category"
                  data-act="add-category"
                ></button>
              </msc-scroll-fader>
            </div>
          </div>
        </div>
      </div>
    </div>
  </msc-dialogs>

  <!-- drag-image -->
  <div class="uni-category-manager__drag-canvas">
    <div class="uni-category-manager__drag-image" data-content=""></div>
  </div>

  <!-- add / edit -->
  <msc-dialogs id="dialog-edit" closedby="closerequest">
    <form class="dialog-content" data-mode="add">
      <div class="dialog-content__head">
        <p class="dialog-content__head__title"></p>
      </div>
      <div class="dialog-content__body">
        <uni-input-field>
          <input
            slot="input"
            type="text"
            name="category-name"
            placeholder="請輸入分類"
            maxlength="20"
            pattern="(?=.*\\S).{1,20}"
            autocomplete="off"
            required
          />
        </uni-input-field>
      </div>
      <div class="dialog-content__foot">
        <uni-button-field
          appearance="outlined"
          theme="main"
          size="large"
        >
          <button
            slot="button"
            type="button"
            data-type="cancel"
            commandfor="dialog-edit"
            command="--close"
          >
            <span></span>
          </button>
        </uni-button-field>

        <uni-button-field
          appearance="filled"
          theme="main"
          size="large"
        >
          <button
            slot="button"
            type="submit"
            data-type="confirm"
          >
            <span></span>
          </button>
        </uni-button-field>
      </div>
    </form>
  </msc-dialogs>

  <!-- system -->
  <msc-dialogs id="dialog-sys" closedby="closerequest">
    <div class="dialog-content" data-mode="delete">
      <div class="dialog-content__head">
        <p class="dialog-content__head__title"></p>
      </div>
      <div class="dialog-content__body">
        <p class="dialog-content__body__content"></p>
      </div>
      <div class="dialog-content__foot">
        <uni-button-field
          appearance="outlined"
          theme="main"
          size="large"
        >
          <button
            slot="button"
            type="button"
            data-type="cancel"
            commandfor="dialog-sys"
            command="--close"
          >
            <span></span>
          </button>
        </uni-button-field>

        <uni-button-field
          appearance="filled"
          theme="main"
          size="large"
        >
          <button
            slot="button"
            type="button"
            data-type="confirm"
          >
            <span></span>
          </button>
        </uni-button-field>
      </div>
    </div>
  </msc-dialogs>
</div>
`;

const subCategoryTemplate = `
<div
  class="sub-category-unit"
  data-id="{{id}}"
  data-level="sub"
  draggable="true"
  tabindex="0"
>
  <div class="sub-category-unit__start">
    <em class="action-unit" data-type="dragable"></em>
    <p class="text-overflow">{{title}}</p>
  </div>

  <div class="sub-category-unit__end">
    <button
      type="button"
      class="action-unit"
      data-type="edit"
      data-act="edit-category"
      {{^actions.edit}}inert{{/actions.edit}}
    >
      edit
    </button>
    <button
      type="button"
      class="action-unit"
      data-type="delete"
      data-act="delete-category"
      {{^actions.delete}}inert{{/actions.delete}}
    >
      delete
    </button>
  </div>

  <div class="indicator"></div>
</div>
`;

const categoryTemplate = `
{{#categories}}
<div
  class="category-unit"
  data-status="expanded"
  data-id="{{id}}"
  data-level="main"
  draggable="true"
  tabindex="0"
>
  <div class="category-unit__head">
    <div class="category-unit__head__start" data-act="toggle-category">
      <em class="action-unit" data-type="expand" tabindex="0"></em>
      <p class="text-overflow">{{title}}</p>
    </div>
    <div class="category-unit__head__end">
      <button
        type="button"
        class="action-unit"
        data-type="edit"
        data-act="edit-category"
        {{^actions.edit}}inert{{/actions.edit}}
      >
        edit
      </button>
      <button
        type="button"
        class="action-unit"
        data-type="delete"
        data-act="delete-category"
        {{^actions.delete}}inert{{/actions.delete}}
      >
        delete
      </button>
    </div>
  </div>

  <div class="category-unit__body">
    <div class="category-unit__body__subcategories">
      {{#subCategories}}
      ${subCategoryTemplate}
      {{/subCategories}}
    </div>

    <div class="category-unit__body__action">
      <button
        type="button"
        class="btn-sub-category"
        data-act="add-category"
        {{^actions.add}}inert{{/actions.add}}
      ></button>
    </div>
  </div>

  <div class="indicator"></div>
</div>
{{/categories}}
`;

export class UniCategoryManager extends HTMLElement {
  #data;
  #nodes;
  #config;

  constructor(config) {
    super();

    // template
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.appendChild(template.content.cloneNode(true));

    // data
    this.#data = {
      controller: '',
      controllerForDD: '',
      dragInfo: {
        trigger: '',
        top: 0
      },
      autoScroll: {
        rafId: null,
        speed: 0
      },
      listingsFetched: false
    };

    // nodes
    this.#nodes = {
      manager: this.shadowRoot.querySelector('.uni-category-manager'),
      scrollFader: this.shadowRoot.querySelector('msc-scroll-fader'),
      list: this.shadowRoot.querySelector('.category-manager__body__list'),
      dragImage: this.shadowRoot.querySelector('.uni-category-manager__drag-image'),
      dragCanvas: this.shadowRoot.querySelector('.uni-category-manager__drag-canvas'),
      dialogMain: this.shadowRoot.querySelector('#dialog-category-manager'),
      dialogEdit: this.shadowRoot.querySelector('#dialog-edit'),
      dialogSys: this.shadowRoot.querySelector('#dialog-sys'),
      formEdit: this.shadowRoot.querySelector('#dialog-edit form'),
      formEditInput: this.shadowRoot.querySelector('#dialog-edit form uni-input-field'),
    };

    // config
    this.#config = {
      ...defaults,
      ...config // new UniCategoryManager(config)
    };

    // evts
    this._onClick = this._onClick.bind(this);
    this._onDnD = this._onDnD.bind(this);
    this._onSubmit = this._onSubmit.bind(this);
    this._onFormInput = this._onFormInput.bind(this);
    this._onSysDialogConfirm = this._onSysDialogConfirm.bind(this);
    this._onToggle = this._onToggle.bind(this);
  }

  async connectedCallback() {
    const { config, error } = await _wcl.getWCConfig(this);
    const { manager, scrollFader, formEdit, dialogSys, dialogMain } = this.#nodes;

    if (error) {
      console.warn(`${_wcl.classToTagName(this.constructor.name)}: ${error}`);
      this.remove();
      return;
    } else {
      this.#config = {
        ...this.#config,
        ...config
      };
    }

    // upgradeProperty
    Object.keys(defaults).forEach((key) => this.#upgradeProperty(key));

    // evts
    this.#data.controller = new AbortController();
    const signal = this.#data.controller.signal;
    manager.addEventListener('click', this._onClick, { signal });
    scrollFader.addEventListener('dragover', this._onDnD, { signal });
    scrollFader.addEventListener('drop', this._onDnD, { signal });
    scrollFader.addEventListener('dragleave', this._onDnD, { signal });
    formEdit.addEventListener('submit', this._onSubmit, { signal });
    formEdit.addEventListener('input', this._onFormInput, { signal });
    formEdit.addEventListener('invalid', this._onFormInput, { signal, capture: true });
    dialogSys.querySelector('button[data-type=confirm]').addEventListener('click', this._onSysDialogConfirm, { signal });
    dialogMain.addEventListener('msc-dialogs-toggle', this._onToggle, { signal });

    this.#buildStage();
    this.#attachEvsnts();
  }

  disconnectedCallback() {
    this.#stopAutoScroll();
    this.#data.controller.abort?.();
    this.#data.controllerForDD.abort?.();
  }

  #format(attrName, oldValue, newValue) {
    const hasValue = newValue !== null;

    if (!hasValue) {
      if (booleanAttrs.includes(attrName)) {
        this.#config[attrName] = false;
      } else {
        this.#config[attrName] = defaults[attrName];
      }
    } else {
      switch (attrName) {
        case 'categories': {
          try {
            const categories = JSON.parse(newValue);

            this.#config[attrName] = categories;
          } catch(err) {
            console.warn(`${_wcl.classToTagName(this.constructor.name)}: ${err.message}`);
          }
          break;
        }

        case 'l10n':
        case 'webservice': {
          let values = {};
          try {
            values = JSON.parse(newValue);
          } catch(err) {
            console.warn(`${_wcl.classToTagName(this.constructor.name)}: ${err.message}`);
          }

          this.#config[attrName] = {
            ...defaults[attrName],
            ...values
          };
          break;
        }
      }
    }
  }

  attributeChangedCallback(attrName, oldValue, newValue) {
    if (!UniCategoryManager.observedAttributes.includes(attrName)) {
      return;
    }

    this.#format(attrName, oldValue, newValue);

    switch (attrName) {
      case 'categories': {
        this.#renderCategories();
        break;
      }

      case 'l10n': {
        const { inputPlaceholder } = this.l10n;

        this.#nodes.dialogEdit.querySelector('input').placeholder = inputPlaceholder;
        break;
      }
    }
  }

  static get observedAttributes() {
    return Object.keys(defaults); // UniCategoryManager.observedAttributes
  }

  static get supportedEvents() {
    return Object.keys(customEvents).map(
      (key) => {
        return customEvents[key];
      }
    );
  }

  #upgradeProperty(prop) {
    let value;

    if (UniCategoryManager.observedAttributes.includes(prop)) {
      if (Object.prototype.hasOwnProperty.call(this, prop)) {
        value = this[prop];
        delete this[prop];
      } else {
        if (booleanAttrs.includes(prop)) {
          value = (this.hasAttribute(prop) || this.#config[prop]) ? true : false;
        } else if (objectAttrs.includes(prop)) {
          value = this.hasAttribute(prop) ? this.getAttribute(prop) : JSON.stringify(this.#config[prop]);
        } else {
          value = this.hasAttribute(prop) ? this.getAttribute(prop) : this.#config[prop];
        }
      }

      this[prop] = value;
    }
  }

  #attachEvsnts() {
    this.#data.controllerForDD.abort?.();

    this.#data.controllerForDD = new AbortController();
    const signal = this.#data.controllerForDD.signal;

    Array.from(this.#nodes.list.querySelectorAll('[data-level]'))
      .forEach(
        (unit) => {
          unit.addEventListener('dragstart', this._onDnD, { signal });
          unit.addEventListener('dragend', this._onDnD, { signal });
        }
      );
  }

  #listingsNormalizer(response) {
    const rawList = response?.customCategories ?? [];

    const categories = rawList
      .filter((main) => !main.isVirtual)
      .map((main) => {
        const rawSubs = (main.subCategories ?? []).filter((sub) => !sub.isVirtual);

        const subCategories = rawSubs.map((sub) => {
          const hasSubItems = (sub.itemQuantity ?? 0) > 0;

          return {
            id: String(sub.categoryId),
            title: sub.name ?? '',
            actions: {
              edit: true,
              delete: !hasSubItems
            }
          };
        });

        const hasMainItems = (main.itemQuantity ?? 0) > 0;
        const hasAnySubItems = rawSubs.some((sub) => (sub.itemQuantity ?? 0) > 0);

        return {
          id: String(main.categoryId),
          title: main.name ?? '',
          actions: {
            add: !hasMainItems,
            edit: true,
            delete: !hasMainItems && !hasAnySubItems
          },
          subCategories
        };
      });

    return categories;
  }

  #renderCategories() {
    const { list } = this.#nodes;

    this.#data.controllerForDD.abort?.();

    list.replaceChildren();
    const categoriesString = Mustache.render(categoryTemplate, { categories: this.categories });

    list.insertAdjacentHTML('beforeend', categoriesString);
    this.#attachEvsnts();
  }

  async #buildStage() {
    const { listingsFetched } = this.#data;

    if (listingsFetched) {
      return;
    }

    this.#data.listingsFetched = true;

    try {
      const response = await this.#request('listings');

      this.categories = this.#listingsNormalizer(response);
    } catch(error) {
      console.warn(`${_wcl.classToTagName(this.constructor.name)}: ${error}`);
    
      const { message, cause } = error;
      this.#fireEvent(customEvents.error, {
        message,
        ...(cause && { cause })
      });
    }
  }

  set l10n(value) {
    if (value) {
      const newValue = {
        ...defaults.l10n,
        ...this.l10n,
        ...(typeof value === 'string' ? JSON.parse(value) : value)
      };
      this.setAttribute('l10n', JSON.stringify(newValue));
    } else {
      this.removeAttribute('l10n');
    }
  }

  get l10n() {
    return this.#config.l10n;
  }

  set categories(value) {
    if (value) {
      const newValue = [
        ...(typeof value === 'string' ? JSON.parse(value) : value)
      ];
      this.setAttribute('categories', JSON.stringify(newValue));
    } else {
      this.removeAttribute('categories');
    }
  }

  get categories() {
    return this.#config.categories;
  }

  set webservice(value) {
    if (value) {
      const newValue = {
        ...defaults.webservice,
        ...this.webservice,
        ...(typeof value === 'string' ? JSON.parse(value) : value)
      };
      this.setAttribute('webservice', JSON.stringify(newValue));
    } else {
      this.removeAttribute('webservice');
    }
  }

  get webservice() {
    return this.#config.webservice;
  }

  async #request(endpointKey, { method = 'GET', pathParams = {}, queryParams = {}, body } = {}) {
    const {
      urls = {},
      params: defaultParams = {},
      headers: defaultHeaders = {},
      credentials = 'omit',
      timeout = 10000
    } = this.webservice;

    let rawUrl = urls[endpointKey];
    if (!rawUrl) {
      throw new Error(`Unknown API endpoint: ${endpointKey}`);
    }

    // 1. 替換路徑變數，例如 {{categoryId}}
    rawUrl = rawUrl.replace(/\{\{(\w+)\}\}/g, (_, key) => {
      if (pathParams[key] === undefined) {
        throw new Error(`Missing path parameter: ${key}`);
      }
      return encodeURIComponent(pathParams[key]);
    });

    // 2. 組裝 URL 與 Query Params（自動相容絕對路徑與相對路徑）
    const fetchUrl = new URL(rawUrl, window.location.origin);
    const mergedParams = { ...defaultParams, ...queryParams };
    Object.entries(mergedParams).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        fetchUrl.searchParams.set(key, value);
      }
    });

    // 3. 組裝 Headers（有 body 時才自動補上 Content-Type，避免 GET 多發 Preflight）
    const headers = { ...defaultHeaders };
    if (body !== undefined && !headers['Content-Type']) {
      headers['Content-Type'] = 'application/json';
    }

    // 4. 發送請求並掛載 Timeout
    const response = await fetch(fetchUrl.toString(), {
      method,
      headers,
      credentials,
      mode: 'cors',
      ...(body !== undefined && { body: JSON.stringify(body) }),
      ...(timeout > 0 && { signal: AbortSignal.timeout(timeout) })
    });

    // 5. 錯誤處理保留 cause
    if (!response.ok) {
      const contentType = response.headers.get('content-type') || '';
      const cause = contentType.includes('application/json')
        ? await response.json().catch(() => null)
        : await response.text();

      throw new Error(`Network response was not OK (${response.status}).`, { cause });
    }

    // 6. 處理 204 No Content 或空 body 的情況
    if (response.status === 204) {
      return null;
    }

    const text = await response.text();
    return text ? JSON.parse(text) : null;
  }
  
  #fireEvent(evtName, detail) {
    this.dispatchEvent(new CustomEvent(evtName,
      {
        bubbles: true,
        composed: true,
        ...(detail && { detail })
      }
    ));
  }

  _onClick(evt) {
    const trigger = evt.target.closest('[data-act]');
    
    if (!trigger) {
      return;
    }

    evt.preventDefault();

    const act = trigger.dataset.act;
    const { manager, dialogEdit, formEdit, formEditInput } = this.#nodes;
    const mode = manager.dataset.mode;

    switch (act) {
      case 'switch-mode': {
        manager.dataset.mode = mode === 'sort' ? 'normal' : 'sort';
        break;
      }

      case 'toggle-category': {
        if (mode === 'normal') {
          const category = trigger.closest('.category-unit');
          const status = category.dataset.status;

          category.dataset.status = status === 'collapsed' ? 'expanded' : 'collapsed';
        }
        break;
      }

      case 'add-category': {
        const host = trigger.closest('[data-level]');
        const input = formEditInput.querySelector('input');

        this.#resetFormEdit();
        formEdit.inert = false;
        formEdit.dataset.mode = 'add-category';
        formEdit.dataset.id = host?.dataset?.id || '';
        
        dialogEdit.showModal();
        input.focus();
        break;
      }

      case 'edit-category': {
        const host = evt.target.closest('[data-level]');
        const id = host.dataset.id;
        const { item } = this.#findCategoryById(id);
        const input = formEditInput.querySelector('input');

        this.#resetFormEdit();
        formEdit.inert = false;
        formEdit.dataset.mode = act;
        formEdit.dataset.id = id;
        input.value = item.title;
        formEditInput.refresh();

        dialogEdit.showModal();
        input.focus();
        break;
      }

      case 'delete-category': {
        const host = trigger.closest('[data-level]');

        this.#showMessage({
          dataset: {
            mode: 'delete',
            id: host.dataset.id
          }
        });
      }
    }
  }

  #showMessage(data = {}) {
    const { dialogSys } = this.#nodes;
    const title = dialogSys.querySelector('.dialog-content__head__title');
    const content = dialogSys.querySelector('.dialog-content__body__content');
    const wrap = dialogSys.querySelector('.dialog-content');
    data = {
      dataset: {},
      title: '',
      message: '',
      ...data
    };

    Object.assign(wrap.dataset, data.dataset);
    title.textContent = data.title;
    content.textContent = data.message;
    
    dialogSys.showModal();
    dialogSys.querySelector('[data-type=confirm]').focus();
  }

  #clearIndicator() {
    const { list } = this.#nodes;

    Array.from(list.querySelectorAll('[data-indicate]'))
      .forEach(
        (unit) => {
          unit.toggleAttribute('data-indicate', false);
        }
      );
  }

  #findCategoryById(id) {
    const categories = this.categories;

    for (let i = 0; i < categories.length; i++) {
      const main = categories[i];

      if (main.id === id) {
        return {
          level: 'main',
          item: main,
          parent: null,
          list: categories,
          index: i
        };
      }

      const subCategories = main.subCategories ?? [];
      const subIndex = subCategories.findIndex((sub) => sub.id === id);

      if (subIndex !== -1) {
        return {
          level: 'sub',
          item: subCategories[subIndex],
          parent: main,
          list: subCategories,
          index: subIndex
        };
      }
    }

    return null;
  }

  #syncUIState() {
    for (const main of this.categories) {
      const mainEl = this.#nodes.list.querySelector(`:scope > [data-level="main"][data-id="${main.id}"]`);
      if (!mainEl) continue;

      const deleteBtn = mainEl.querySelector(':scope > .category-unit__head [data-act="delete-category"]');
      if (deleteBtn) {
        deleteBtn.inert = !main.actions.delete;
      }
    }
  }

  #syncCategoriesFromDOM() {
    const itemMap = new Map();

    for (const main of this.categories) {
      itemMap.set(main.id, main);
      for (const sub of main.subCategories ?? []) {
        itemMap.set(sub.id, sub);
      }
    }

    const updatedCategories = Array.from(
      this.#nodes.list.querySelectorAll(':scope > [data-level="main"]')
    ).map((mainEl) => {
      const mainData = itemMap.get(mainEl.dataset.id);
      const subCategories = Array.from(
        mainEl.querySelectorAll('[data-level="sub"]')
      ).map((subEl) => itemMap.get(subEl.dataset.id));

      // 直接由既有的 actions 推導業務規則，不污染資料結構：
      // 1. !mainData.actions.add => 主分類自身有直接歸戶商品
      // 2. !sub.actions.delete  => 該子分類有商品
      const hasMainItems = !mainData.actions.add;
      const hasAnySubItems = subCategories.some((sub) => !sub.actions.delete);

      return {
        ...mainData,
        actions: {
          ...mainData.actions,
          delete: !hasMainItems && !hasAnySubItems
        },
        subCategories
      };
    });

    this.#config.categories = updatedCategories;
  }

  #updateAutoScroll(clientY) {
    const { scrollFader } = this.#nodes;
    if (!scrollFader) {
      return;
    }

    const { top, bottom, height } = scrollFader.getBoundingClientRect();
    const isHoverable = window.matchMedia('(hover: hover)').matches;
    const threshold = Math.min(isHoverable ? 60 : 80, height * 0.25);
    const maxSpeed = 14;
    let speed = 0;

    if (clientY < top + threshold) {
      const ratio = Math.min(1, (top + threshold - clientY) / threshold);
      speed = -Math.ceil(ratio * maxSpeed);
    } else if (clientY > bottom - threshold) {
      const ratio = Math.min(1, (clientY - (bottom - threshold)) / threshold);
      speed = Math.ceil(ratio * maxSpeed);
    }

    this.#data.autoScroll.speed = speed;

    if (speed !== 0 && !this.#data.autoScroll.rafId) {
      const step = () => {
        const currentSpeed = this.#data.autoScroll.speed;
        if (currentSpeed === 0) {
          this.#data.autoScroll.rafId = null;
          return;
        }

        scrollFader.scrollTop += currentSpeed;
        this.#data.autoScroll.rafId = requestAnimationFrame(step);
      };

      this.#data.autoScroll.rafId = requestAnimationFrame(step);
    }
  }

  #stopAutoScroll() {
    this.#data.autoScroll.speed = 0;
    if (this.#data.autoScroll.rafId) {
      cancelAnimationFrame(this.#data.autoScroll.rafId);
      this.#data.autoScroll.rafId = null;
    }
  }

  async _onDnD(evt) {
    const { type, target } = evt;
    const trigger = target.closest('[data-level]');
    const { manager, scrollFader, list, dragImage, dragCanvas } = this.#nodes;
    const mode = manager.dataset.mode;

    if (mode !== 'sort') {
      evt.preventDefault();
      return;
    }

    evt.stopPropagation();

    switch (type) {
      case 'dragstart': {
        const { top } = trigger.getBoundingClientRect();
        const title = trigger.querySelector('.text-overflow').textContent.trim();

        dragImage.dataset.content = title;
        evt.dataTransfer.setData('text/plain', title);
        evt.dataTransfer.setDragImage(dragCanvas, 150 + 16, 28 + 16);

        trigger.dataset.dragging = true;
        this.#data.dragInfo = {
          trigger,
          top
        };
        break;
      }

      case 'dragover': {
        evt.preventDefault();
        evt.dataTransfer.dropEffect = 'move';

        this.#updateAutoScroll(evt.clientY);

        const { trigger, top: originTop } = this.#data.dragInfo;
        const mainUnit = target.closest('[data-level="main"]');

        if (!trigger || !mainUnit) {
          return;
        }

        const level = trigger.dataset.level;

        if (level === 'sub') {
          const mainData = this.#findCategoryById(mainUnit.dataset.id);
          const canAdd = Boolean(mainData?.item?.actions?.add);
          const isEmpty = !mainUnit.querySelector('[data-level="sub"]');

          if (canAdd && isEmpty) {
            this.#clearIndicator();
            mainUnit.dataset.indicate = 'none';
            break;
          }
        }

        const hoveredUnit = target.closest(`[data-level="${level}"]`);

        if (!hoveredUnit || hoveredUnit === trigger) {
          return;
        }

        this.#clearIndicator();
        const { top } = hoveredUnit.getBoundingClientRect();

        hoveredUnit.dataset.indicate = originTop < top ? 'end' : 'start';
        break;
      }

      case 'dragleave': {
        if (!scrollFader.contains(evt.relatedTarget)) {
          this.#stopAutoScroll();
        }
        break;
      }

      case 'drop': {
        evt.preventDefault();
        this.#stopAutoScroll();

        const { trigger } = this.#data.dragInfo;
        const hoveredCategory = list.querySelector('[data-indicate]');
        const indicate = hoveredCategory?.dataset.indicate;

        this.#clearIndicator();

        if (!trigger || !hoveredCategory) {
          break;
        }

        const id = trigger.dataset.id;
        const level = trigger.dataset.level;
        const container = hoveredCategory.parentElement;
        const units = Array.from(container.querySelectorAll(`[data-level="${level}"]`));
        const index = units.indexOf(hoveredCategory);

        switch (indicate) {
          case 'start': {
            try {
              await this.#request('order', {
                method: 'PUT',
                pathParams: {
                  categoryId: id
                },
                body: {
                  ...(level === 'main' && {
                    parentCategoryId: '0',
                    nextSiblingCategoryId: units[index].dataset.id
                  }),
                  ...(level === 'sub' && {
                    parentCategoryId: hoveredCategory.closest('[data-level=main]').dataset.id,
                    nextSiblingCategoryId: units[index].dataset.id
                  })
                }
              });

              // update UI
              container.insertBefore(trigger, units[index]);
            } catch(error) {
              console.warn(`${_wcl.classToTagName(this.constructor.name)}: ${error}`);
            
              const { message, cause } = error;
              this.#fireEvent(customEvents.error, {
                message,
                ...(cause && { cause })
              });
            }
            break;
          }

          case 'end': {
            if (index + 1 === units.length) {
              try {
                await this.#request('order', {
                  method: 'PUT',
                  pathParams: {
                    categoryId: id
                  },
                  body: {
                    ...(level === 'main' && { parentCategoryId: '0' }),
                    ...(level === 'sub' && {
                      parentCategoryId: hoveredCategory.closest('[data-level=main]').dataset.id,
                    })
                  }
                });

                // update UI
                container.appendChild(trigger);
              } catch(error) {
                console.warn(`${_wcl.classToTagName(this.constructor.name)}: ${error}`);
              
                const { message, cause } = error;
                this.#fireEvent(customEvents.error, {
                  message,
                  ...(cause && { cause })
                });
              }
            } else {
              try {
                await this.#request('order', {
                  method: 'PUT',
                  pathParams: {
                    categoryId: id
                  },
                  body: {
                    ...(level === 'main' && {
                      parentCategoryId: '0',
                      nextSiblingCategoryId: units[index + 1].dataset.id
                    }),
                    ...(level === 'sub' && {
                      parentCategoryId: hoveredCategory.closest('[data-level=main]').dataset.id,
                      nextSiblingCategoryId: units[index + 1].dataset.id
                    })
                  }
                });

                // update UI
                container.insertBefore(trigger, units[index + 1]);
              } catch(error) {
                console.warn(`${_wcl.classToTagName(this.constructor.name)}: ${error}`);
              
                const { message, cause } = error;
                this.#fireEvent(customEvents.error, {
                  message,
                  ...(cause && { cause })
                });
              }
            }
            break;
          }

          case 'none': {
            try {
              await this.#request('order', {
                method: 'PUT',
                pathParams: {
                  categoryId: id
                },
                body: {
                  parentCategoryId: hoveredCategory.dataset.id
                }
              });

              // update UI
              hoveredCategory.querySelector('.category-unit__body__subcategories').appendChild(trigger);
            } catch(error) {
              console.warn(`${_wcl.classToTagName(this.constructor.name)}: ${error}`);
            
              const { message, cause } = error;
              this.#fireEvent(customEvents.error, {
                message,
                ...(cause && { cause })
              });
            }
            break;
          }
        }

        this.#syncCategoriesFromDOM();
        this.#syncUIState();
        break;
      }

      case 'dragend': {
        this.#stopAutoScroll();
        this.#clearIndicator();
        this.#data.dragInfo.trigger?.toggleAttribute('data-dragging', false);
        break;
      }
    }
  }

  #resetFormEdit() {
    const { formEditInput } = this.#nodes;
    const input = formEditInput.querySelector('input');

    formEditInput.stat = 'normal';
    formEditInput.message = '';
    input.value = '';
    formEditInput.refresh();
  }

  _onFormInput(evt) {
    const { type } = evt;
    const { formEditInput } = this.#nodes;

    switch (type) {
      case 'invalid': {
        evt.preventDefault();

        formEditInput.stat = 'invalid';
        formEditInput.message = this.l10n.inputErrorMessage;
        break;
      }

      case 'input': {
        if (formEditInput.stat === 'invalid') {
          this.#resetFormEdit();
        }
        break;
      }
    }
  }

  async _onSubmit(evt) {
    evt.preventDefault();

    const { formEdit, dialogEdit } = this.#nodes;

    if (formEdit.inert) {
      return;
    }

    const mode = formEdit.dataset.mode;
    const formData = new FormData(formEdit);
    const fd = Object.fromEntries(formData.entries());
    const name = fd['category-name'].trim();
    
    formEdit.inert = true;
    dialogEdit.closedBy = 'none';

    try {
      switch (mode) {
        case 'add-category': {
          const id = formEdit.dataset.id;

          if (!id) {
            // add main category
            try {
              const { categoryId } = await this.#request('create', {
                method: 'POST',
                body: {
                  name
                }
              });

              const data = {
                id: categoryId,
                title: name,
                actions: {
                  add: true,
                  edit: true,
                  delete: true
                },
                subCategories: []
              };

              // update categories
              this.#config.categories.push(data);

              // update UI
              const categoriesString = Mustache.render(categoryTemplate, { categories: [data] });
              this.#nodes.list.insertAdjacentHTML('beforeend', categoriesString);
              
              this.#attachEvsnts();
            } catch(error) {
              console.warn(`${_wcl.classToTagName(this.constructor.name)}: ${error}`);
            
              const { message, cause } = error;
              this.#fireEvent(customEvents.error, {
                message,
                ...(cause && { cause })
              });
            }
          } else {
            // add sub category
            try {
              const { categoryId } = await this.#request('create', {
                method: 'POST',
                body: {
                  name,
                  parentCategoryId: id
                }
              });

              const data = {
                id: categoryId,
                title: name,
                actions: {
                  edit: true,
                  delete: true
                }
              };

              const { index, list } = this.#findCategoryById(id);

              // update categories
              list[index].subCategories.push(data);

              // update UI
              const categoriesString = Mustache.render(subCategoryTemplate, data);
              this.#nodes.list.querySelector(`:scope > :nth-child(${index+1} of [data-level="main"]) .category-unit__body__subcategories`).insertAdjacentHTML('beforeend', categoriesString);
              
              this.#attachEvsnts();
            } catch(error) {
              console.warn(`${_wcl.classToTagName(this.constructor.name)}: ${error}`);
            
              const { message, cause } = error;
              this.#fireEvent(customEvents.error, {
                message,
                ...(cause && { cause })
              });
            }
          }
          break;
        }

        case 'edit-category': {
          const id = formEdit.dataset.id;
          const { index, item, parent } = this.#findCategoryById(id);

          try {
            await this.#request('edit', {
              method: 'PUT',
              pathParams: {
                categoryId: id
              },
              body: {
                name
              }
            });

            // update UI
            if (parent) {
              const { index: parentIdx } = this.#findCategoryById(parent.id);
              this.#nodes.list.querySelector(`:scope > :nth-child(${parentIdx+1} of [data-level="main"]) :nth-child(${index+1} of .sub-category-unit) .text-overflow`).textContent = name;
            } else {
              this.#nodes.list.querySelector(`:scope > :nth-child(${index+1} of [data-level="main"]) .text-overflow`).textContent = name;
            }

            // update categories
            item.title = name;
          } catch(error) {
            console.warn(`${_wcl.classToTagName(this.constructor.name)}: ${error}`);
          
            const { message, cause } = error;
            this.#fireEvent(customEvents.error, {
              message,
              ...(cause && { cause })
            });
          }
          break;
        }
      }
    } finally {
      formEdit.inert = false;
      dialogEdit.closedBy = 'closerequest';
      dialogEdit.close();
    }
  }

  async _onSysDialogConfirm() {
    const { dialogSys, list } = this.#nodes;
    const wrap = dialogSys.querySelector('.dialog-content');
    const { mode, id } = wrap.dataset;

    switch (mode) {
      case 'delete': {
        const target = this.#findCategoryById(id);

        try {
          await this.#request('delete', {
            method: 'DELETE',
            pathParams: {
              categoryId: id
            }
          });

          // update categories
          target.list.splice(target.index, 1);

          // update UI
          list.querySelector(`[data-id="${id}"]`).remove();

          this.#attachEvsnts();
          this.#syncUIState();
        } catch(error) {
          console.warn(`${_wcl.classToTagName(this.constructor.name)}: ${error}`);
        
          const { message, cause } = error;
          this.#fireEvent(customEvents.error, {
            message,
            ...(cause && { cause })
          });
        }
        break;
      }
    }

    dialogSys.close();
  }

  _onToggle(evt) {
    const { 
      detail: {
        newState = ''
      } = {}
    } = evt;

    if (newState === 'open') {
      this.#nodes.manager.dataset.mode = 'normal';
    }
  }

  showModal() {
    this.#nodes.dialogMain.showModal();
  }

  close() {
    this.#nodes.dialogMain.close();
  }

  refresh() {
    this.#data.listingsFetched = false;
    this.#buildStage();
  }
}

// define web component
const S = _wcl.supports();
const T = _wcl.classToTagName('UniCategoryManager');
if (S.customElements && S.shadowDOM && S.template && !window.customElements.get(T)) {
  window.customElements.define(_wcl.classToTagName('UniCategoryManager'), UniCategoryManager);
}