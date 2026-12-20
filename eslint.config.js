// ============================================================================================= //
//                                            ESLINT                                             //
// ============================================================================================= //

import { defineConfig } from 'eslint/config';
import frontFactory from '@front-factory/eslint-config';

export default defineConfig([
    {
        extends: [
            frontFactory({
                env: 'node'
            })
        ]
    }
]);
