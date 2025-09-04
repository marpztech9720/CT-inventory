
import React from 'react';
import { PACKAGE_DEFINITIONS } from '../constants';
import { PackageComponent } from '../types';

export const PackagesView: React.FC = () => {
    return (
        <div className="space-y-8 animate-fadeIn">
            <h2 className="text-4xl font-orbitron text-cyan-300">Package Definitions</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {Object.entries(PACKAGE_DEFINITIONS).map(([name, components]) => (
                    <div key={name} className="bg-black/30 border-2 border-cyan-500/30 rounded-lg p-6">
                        <h3 className="text-2xl font-orbitron text-cyan-400 mb-4">{name}</h3>
                        <ul className="space-y-2">
                            {(components as PackageComponent[]).map(comp => (
                                <li key={comp.item} className="flex justify-between p-2 rounded bg-gray-800/50">
                                    <span className="text-gray-300">{comp.item}</span>
                                    <span className="text-white font-mono">x {comp.quantity}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    );
};