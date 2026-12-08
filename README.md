# uni-category-manager

[![Published on webcomponents.org](https://img.shields.io/badge/webcomponents.org-published-blue.svg)](https://www.webcomponents.org/element/uni-category-manager) [![DeepScan grade](https://deepscan.io/api/teams/16372/projects/32909/branches/1116188/badge/grade.svg)](https://deepscan.io/dashboard#view=project&tid=16372&pid=32909&bid=1116188)


A Web Component built on the Uniopen Design Language that empowers users to organize and manage product categories intuitively.

&lt;uni-category-manager /> is a self-contained, standards-based Web Component designed to streamline two-tier category management for product organization. Built in alignment with the Uniopen Design Language, it provides an intuitive modal interface for creating, renaming, deleting, and reordering main and sub-categories—complete with native drag-and-drop sorting, edge auto-scrolling, and built-in RESTful API synchronization while enforcing item-assignment constraints out of the box.

## Basic Usage

&lt;uni-category-manager /> is a web component. All we need to do is put the required script into your HTML document. Then follow &lt;uni-category-manager />'s html structure and everything will be all set.

- Required Script

  ```html
  <script
    type="module"
    src="https://unpkg.com/uni-category-manager/mjs/wc-uni-category-manager.js">        
  </script>
  ```

- Structure

  Put &lt;uni-category-manager /> into HTML document. It will have different functions and looks with attribute mutation.

  ```html
  <uni-category-manager>
    <script type="application/json">
      {
        "categories": [
          {
            "id": "10001",
            "title": "new! [ 新品上架 ] 秋冬新品特價單件9折，買三件 88 折",
            "actions": {
              "add": true,
              "edit": true,
              "delete": true
            },
            "subCategories": [
              {
                "id": "10001-1",
                "title": "全商品兩件 88 折",
                "actions": {
                  "edit": true,
                  "delete": true
                }
              },
              {
                "id": "10001-2",
                "title": "全商品兩件 77 折",
                "actions": {
                  "edit": true,
                  "delete": true
                }
              },
              {
                "id": "10001-3",
                "title": "全商品兩件 66 折",
                "actions": {
                  "edit": true,
                  "delete": true
                }
              }
            ]
          },
          {
            "id": "10002",
            "title": "新分類 1",
            "actions": {
              "add": true,
              "edit": true,
              "delete": false
            },
            "subCategories": [
              {
                "id": "10002-1",
                "title": "全商品兩件 aa 折",
                "actions": {
                  "edit": true,
                  "delete": true
                }
              },
              {
                "id": "10002-2",
                "title": "全商品兩件 bb 折",
                "actions": {
                  "edit": true,
                  "delete": false
                }
              }
            ]
          },
          {
            "id": "10003",
            "title": "新分類 2 (已有商品歸戶)",
            "actions": {
              "add": false,
              "edit": true,
              "delete": false
            },
            "subCategories": []
          }
        ],
        "webservice": {
          "urls": {
            "listings": "https://api.bid.yahoo.com/api/booth/v1/iom/stores/Y2066952760/categories?scope=allWithQuantity",
            "create": "https://api.bid.yahoo.com/api/config/v1/iom/store/categories",
            "edit": "https://api.bid.yahoo.com/api/config/v1/iom/store/categories/{{categoryId}}",
            "delete": "https://api.bid.yahoo.com/api/config/v1/iom/store/categories/{{categoryId}}",
            "order": "https://api.bid.yahoo.com/api/config/v1/iom/store/categories/{{categoryId}}/reorder"
          },
          "credentials": "include",
          "params": {
            "ecid": "Y2066952760"
          },
          "headers": {
            "Content-Type": "application/json",
            "X-WSSID-Authorization": "qwertzca"
          },
          "timeout": 10000
        },
        "l10n": {
          "inputPlaceholder": "請輸入分類名稱",
          "inputErrorMessage": "請輸入分類名稱"
        }
      }
    </script>
  </uni-category-manager>
  ```

## JavaScript Instantiation

&lt;uni-category-manager /> could also use JavaScript to create DOM element. Here comes some examples.

```html
<script type="module">
import { UniCategoryManager } from 'https://unpkg.com/uni-category-manager/mjs/wc-uni-category-manager.js';

const detailsTemplate = document.querySelector('.my-details-template');

// use DOM api
const nodeA = document.createElement('uni-category-manager');
document.body.appendChild(nodeA);
nodeA.categories = [...];

// new instance with Class
const nodeB = new UniCategoryManager();
document.body.appendChild(nodeB);
nodeB.categories = [...];

// new instance with Class & default config
const config = {
  categories: [
    {
      id: '10001',
      title: 'category 1',
      actions: {
        add: true,
        edit: true,
        delete: true
      },
      subCategories: [
        {
          id: '10001-1',
          title: 'category 1-1',
          actions: {
            edit: true,
            delete: true
          }
        },
        {
          id: '10001-2',
          title: 'category 1-2',
          actions: {
            edit: true,
            delete: true
          }
        }
      ]
    }
  ],
  l10n: {
    inputPlaceholder: '請輸入分類名稱',
    inputErrorMessage: '請輸入分類名稱'
  }
};

const nodeC = new UniCategoryManager(config);
document.body.appendChild(nodeC);
</script>
```

## Style Customization

Developers could apply styles to decorate &lt;uni-category-manager />'s looking.

```html
<style>
uni-category-manager {
  --uni-category-manager-form-title-add: '新增分類名稱';
  --uni-category-manager-form-title-edit: '編輯分類名稱';
  --uni-category-manager-delete-content: '確定刪除分類嗎？';
  --uni-category-manager-dialog-button-confirm: '確定';
  --uni-category-manager-dialog-button-cancel: '取消';
  --uni-category-manager-add-main-category: '新增主分類';
  --uni-category-manager-add-sub-category: '新增子分類';

  --uni-category-manager-sub-content-normal: '分類列表';
  --uni-category-manager-sub-content-sort: '拖曳排序，子分類僅能在同層移動';
  --uni-category-manager-sub-content-action-normal: '調整排序';
  --uni-category-manager-sub-content-action-sort: '結束排序';
}
</style>
```

## Attributes

&lt;uni-category-manager /> component exposes a curated set of attributes, enabling developers to dynamically adjust the user interface. This provides the flexibility to tailor the component’s appearance to seamlessly adapt to any given context.

- **categories**

  Defines the two-tier hierarchical category dataset and synchronizes the rendered category tree. Accepts a JSON-formatted string (via HTML attribute) or an Array of main category objects (via JavaScript property)—each containing an `id`, `title`, `permission actions`, and `nested subCategories`—to populate and dynamically re-render the list. Defaults to `[]`.

  ```html
  <uni-category-manager
    categories='[{"id":"10001","title":"category 1","actions":{"add":true,"edit":true,"delete":true},"subCategories":[{"id":"10001-1","title":"category 1-1","actions":{"edit":true,"delete":true}}]}]'
  >
  </uni-category-manager>
  ```

- **webservice**

  Configures the RESTful API endpoints and Fetch request options used for category synchronization. Accepts a JSON-formatted string (via HTML attribute) or a configuration Object (via JavaScript property) specifying endpoint templates (urls for `listings`, `create`, `edit`, `delete`, and `order`), credentials, default query params, HTTP headers, and request timeout in milliseconds. Merges with the component's default service settings when updated.

  ```html
  <uni-category-manager
    webservice='{"urls":{"listings":"https://api.bid.yahoo.com/api/booth/v1/iom/stores/Y2066952760/categories?scope=allWithQuantity","create":"https://api.bid.yahoo.com/api/config/v1/iom/store/categories","edit":"https://api.bid.yahoo.com/api/config/v1/iom/store/categories/{{categoryId}}","delete":"https://api.bid.yahoo.com/api/config/v1/iom/store/categories/{{categoryId}}","order":"https://api.bid.yahoo.com/api/config/v1/iom/store/categories/{{categoryId}}/reorder"},"credentials":"include","params":{"ecid":"Y2066952760"},"headers":{"Content-Type":"application/json","X-WSSID-Authorization":"qwertzca"},"timeout":10000}'
  >
  </uni-category-manager>
  ```

- **l10n**

  Customizes the localized UI strings displayed within the category form dialog. Accepts a JSON-formatted string (via HTML attribute) or an Object (via JavaScript property) specifying `inputPlaceholder` for the category name input field and `inputErrorMessage` for validation feedback. Merges with the component's default strings when updated.

  ```html
  <uni-category-manager
    l10n='{"inputPlaceholder":"請輸入分類名稱","inputErrorMessage":"請輸入分類名稱"}'
  >
  </uni-category-manager>
  ```

## Properties

| Property Name | Type | Description |
| ----------- | ----------- | ----------- |
| categories | Array | Gets or sets the two-tier hierarchical category dataset rendered by the component. Accepts an Array of main category objects (or a JSON-formatted string), serializing the value to the `categories attribute` and triggering a UI re-render on update. Defaults to []. |
| webservice | Object | Gets or sets the RESTful API endpoints and Fetch request configuration object used for category synchronization. Accepts a configuration Object (or a JSON-formatted string), merging it with the component's default service settings (urls, credentials, params, headers, and timeout) and reflecting the serialized value to the `webservice attribute`. |
| l10n | Object | Gets or sets the localized UI strings configuration object used within the category form dialog. Accepts an Object (or a JSON-formatted string), merging `inputPlaceholder` and `inputErrorMessage` with the component's default strings, reflecting the serialized value to the `l10n attribute`, and immediately updating the input's placeholder text. |

## Event
| Event Signature | Description |
| ----------- | ----------- |
| uni-category-manager-error | Dispatched when an asynchronous RESTful API request fails, times out, or encounters a network or HTTP error during category operations (fetching, creating, updating, deleting, or reordering). Bubbles and crosses Shadow DOM boundaries (`composed: true`), providing `event.detail` with an `error message` string and an optional `cause` object containing diagnostic details such as the HTTP status code or response payload. |


## Method
| Mathod Signature | Description |
| ----------- | ----------- |
| showModal() | Opens the category manager dialog in modal mode over the top layer, resetting the interface to its default view state and synchronizing the latest category hierarchy from the configured listings endpoint before display. |
| close() | Closes the open category manager modal dialog programmatically, dismissing the top-layer overlay and returning focus and interaction control back to the underlying document. |
| refresh() | Invalidates the cached fetch state and re-queries the configured listings endpoint to synchronize the latest category dataset and re-render the category tree UI. |

## Reference
- [&lt;uni-category-manager /> demo](https://blog.lalacube.com/mei/webComponent_uni-category-manager.html)
- [&lt;msc-dialogs />](https://github.com/meistudioli/msc-dialogs)
