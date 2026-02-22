/* extension.js
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 2 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program.  If not, see <http://www.gnu.org/licenses/>.
 *
 * SPDX-License-Identifier: GPL-2.0-or-later
 */
import { Extension, InjectionManager } from 'resource:///org/gnome/shell/extensions/extension.js';
import { Ripples } from 'resource:///org/gnome/shell/ui/ripples.js';

export default class RemoveRippleExtension extends Extension {
    enable() {
        this._injectionManager = new InjectionManager();
        
        // Agora miramos direto na classe Ripples e anulamos a função que dá o "play" na animação
        this._injectionManager.overrideMethod(Ripples.prototype, 'playAnimation', () => {
            return function() {}; 
        });
    }

    disable() {
        this._injectionManager.clear();
        this._injectionManager = null;
    }
}
